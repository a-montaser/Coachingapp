-- HTML skills and saved sessions have different keys from disciplines and instructor favourites.
-- Keep those older selections intact for the archived app.
create table public.learning_profiles (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  interests text[] not null default '{}',
  levels jsonb not null default '{}' check (jsonb_typeof(levels) = 'object'),
  format text not null default 'all' check (format in ('all','private','group')),
  saved text[] not null default '{}'
);
alter table public.learning_profiles enable row level security;
create policy "own learning profile" on public.learning_profiles for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
grant select, insert, update, delete on public.learning_profiles to authenticated;
