-- D91: learners can export their data and delete their account; the app logs its own usage events.

-- Everything the learner's own rows hold, as one JSON document. Runs as the caller, so RLS decides what
-- is "theirs" exactly as it does everywhere else.
create function public.export_my_data() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'exported_at', now(),
    'profile', (select to_jsonb(p) from public.profiles p where p.id = (select auth.uid())),
    'learning_profile', (select to_jsonb(l) from public.learning_profiles l where l.user_id = (select auth.uid())),
    'interests', (select coalesce(jsonb_agg(to_jsonb(i)), '[]') from public.interests i where i.user_id = (select auth.uid())),
    'bookings', (select coalesce(jsonb_agg(to_jsonb(b) order by b.starts_at), '[]') from public.my_bookings b),
    'credit', (select coalesce(jsonb_agg(to_jsonb(c)), '[]') from public.my_credit_history c),
    'reviews', (select coalesce(jsonb_agg(to_jsonb(r)), '[]') from public.reviews r where r.user_id = (select auth.uid())),
    'favourites', (select coalesce(jsonb_agg(to_jsonb(f)), '[]') from public.favourites f where f.user_id = (select auth.uid())),
    'messages', (select coalesce(jsonb_agg(to_jsonb(m) order by m.created_at), '[]') from public.messages m where m.sender_id = (select auth.uid()))
  )
$$;
revoke all on function public.export_my_data() from public, anon;
grant execute on function public.export_my_data() to authenticated;

-- Deletes the caller's account and, by cascade, everything tied to it. Refused while a session is still
-- ahead (held, awaiting approval or payment, or confirmed): cancelling first returns seats and credit
-- through the normal rules, so deletion never strands a seat or skips a refund.
create function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := (select auth.uid());
begin
  if v_uid is null then raise exception 'not_signed_in'; end if;
  if exists (
    select 1 from public.bookings b join public.slots s on s.id = b.slot_id
    where b.user_id = v_uid and b.status <> 'cancelled' and s.ends_at > now()
  ) then raise exception 'has_upcoming'; end if;
  delete from auth.users where id = v_uid;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- First-party analytics: write-only from the app, readable only with the service role (dashboard / SQL).
-- No phone numbers or names: a random device id, the user id when signed in, an event name and a few props.
create table public.events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  device text not null check (length(device) <= 64),
  user_id uuid references auth.users (id) on delete cascade,
  name text not null check (name ~ '^[a-z_]{2,40}$'),
  props jsonb not null default '{}' check (jsonb_typeof(props) = 'object' and length(props::text) <= 2000)
);
alter table public.events enable row level security;
create policy "log own events" on public.events for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));
grant insert on public.events to anon, authenticated;
create index events_name_at on public.events (name, at);
