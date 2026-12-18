-- D91: export holds only your own data; deletion waits for upcoming sessions, then removes everything;
-- events are write-only and can't be logged as someone else.
begin;
select plan(8);

insert into auth.users (id, instance_id, aud, role, phone, created_at, updated_at, raw_app_meta_data, raw_user_meta_data) values
  ('d1111111-1111-4111-8111-111111111111', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', '201000000201', now(), now(), '{}', '{}'),
  ('d2222222-2222-4222-8222-222222222222', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', '201000000202', now(), now(), '{}', '{}');
insert into public.venues (id, name, area_id, lat, lng) values ('daaaaaaa-1000-4000-8000-000000000009', 'Privacy venue', 'zamalek', 30.06, 31.22);
insert into public.instructors (id, display_name, gender, verified) values ('daaaaaaa-1000-4000-8000-000000000001', 'Privacy Coach', 'female', true);
insert into public.offerings (id, instructor_id, discipline_id, venue_id, type, title, duration_min, price_egp, capacity) values
  ('dbbbbbbb-1000-4000-8000-000000000001', 'daaaaaaa-1000-4000-8000-000000000001', 'pottery', 'daaaaaaa-1000-4000-8000-000000000009', 'workshop', 'P workshop', 60, 300, 5);
insert into public.slots (id, offering_id, starts_at, ends_at, capacity) values
  ('dccccccc-1000-4000-8000-000000000001', 'dbbbbbbb-1000-4000-8000-000000000001', now() + interval '5 days', now() + interval '5 days 1 hour', 5);

create function pg_temp.as_user(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
$$;

select pg_temp.as_user('d1111111-1111-4111-8111-111111111111');
set local role authenticated;
select public.book('dccccccc-1000-4000-8000-000000000001', 1, null, 'venue', null, null, false);
insert into public.learning_profiles (interests) values ('{pottery}');

select is(jsonb_array_length(public.export_my_data() -> 'bookings'), 1, 'export holds my booking');
select is(public.export_my_data() -> 'learning_profile' -> 'interests', '["pottery"]'::jsonb, 'and my learning profile');
select throws_ok($$ select public.delete_my_account() $$, 'P0001', 'has_upcoming', 'deletion waits for upcoming sessions');

insert into public.events (device, user_id, name, props) values ('dev-1', 'd1111111-1111-4111-8111-111111111111', 'screen', '{"screen":"discover"}');
select throws_ok($$ insert into public.events (device, user_id, name) values ('dev-1', 'd2222222-2222-4222-8222-222222222222', 'screen') $$,
  '42501', null, 'events cannot be logged as someone else');
select throws_ok($$ select count(*) from public.events $$, '42501', null, 'events are write-only from the app');

select public.cancel_booking((select ref from public.my_bookings limit 1));
select lives_ok($$ select public.delete_my_account() $$, 'with nothing ahead, deletion goes through');
reset role;
select is((select count(*)::int from auth.users where id = 'd1111111-1111-4111-8111-111111111111'), 0, 'the account is gone');
select is((select count(*)::int from public.bookings where user_id = 'd1111111-1111-4111-8111-111111111111')
  + (select count(*)::int from public.events where user_id = 'd1111111-1111-4111-8111-111111111111'), 0, 'and so are its bookings and events');

select * from finish();
rollback;
