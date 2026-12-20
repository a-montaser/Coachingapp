-- Demo inventory (D95): a bookable session with dates for every skill the walkthrough catalogue shows.
-- Fictional, like seed.sql. Safe to run again: it only adds what is missing, and each run tops the dates
-- up to six weeks ahead. Apply to the hosted project with:
--   npx supabase db query --linked -f supabase/demo_inventory.sql
-- Names, areas and prices follow apps/mobile/src/walkthrough/catalog.ts so the cards and the booking agree.

begin;

insert into public.areas (id, name_en, lat, lng) values
  ('dokki', 'Dokki', 30.0385, 31.2123),
  ('garden-city', 'Garden City', 30.0365, 31.2311)
on conflict (id) do nothing;

-- Discipline ids equal the walkthrough skill keys, which is how model.ts `skillFor` matches them.
insert into public.disciplines (id, category_id, name_en, icon, code, sort) values
  ('guitar', 'hobbies', 'Guitar', 'guitar', null, 20),
  ('piano', 'hobbies', 'Piano', 'piano', null, 21),
  ('violin', 'hobbies', 'Violin', 'violin', null, 22),
  ('drums', 'hobbies', 'Drums', 'drums', null, 23),
  ('flute', 'hobbies', 'Flute', 'flute', null, 24),
  ('bass', 'hobbies', 'Bass guitar', 'bass', null, 25),
  ('mobile', 'hobbies', 'Phone photography', 'mobile', null, 26),
  ('portrait', 'hobbies', 'Portrait photography', 'portrait', null, 27),
  ('landscape', 'hobbies', 'Landscape photography', 'landscape', null, 28),
  ('sketch', 'hobbies', 'Sketching', 'sketch', null, 29),
  ('pasta', 'hobbies', 'Pasta making', 'pasta', null, 30),
  ('bread', 'hobbies', 'Bread making', 'bread', null, 31),
  ('cakes', 'hobbies', 'Cake decorating', 'cakes', null, 32),
  ('sushi', 'hobbies', 'Sushi', 'sushi', null, 33),
  ('yoga', 'hobbies', 'Yoga', 'yoga', null, 34),
  ('pilates', 'hobbies', 'Pilates', 'pilates', null, 35),
  ('stretch', 'hobbies', 'Stretching', 'stretch', null, 36),
  ('meditate', 'hobbies', 'Meditation', 'meditate', null, 37),
  ('flowers', 'hobbies', 'Floristry', 'flowers', null, 38),
  ('plants', 'hobbies', 'Houseplants', 'plants', null, 39),
  ('terrarium', 'hobbies', 'Terrariums', 'terrarium', null, 40),
  ('herbs', 'hobbies', 'Herb gardening', 'herbs', null, 41),
  ('salsa', 'hobbies', 'Salsa', 'salsa', null, 42),
  ('ballet', 'hobbies', 'Ballet', 'ballet', null, 43),
  ('hiphop', 'hobbies', 'Hip-hop', 'hiphop', null, 44),
  ('japanese', 'languages', 'Japanese', null, 'JA', 8),
  ('mandarin', 'languages', 'Mandarin', null, 'ZH', 9)
on conflict (id) do nothing;

create temporary table demo (
  name text, gender text, discipline text, area text, venue text, type text, title text,
  level_label text, duration int, price int, capacity int, dow int[], at time
) on commit drop;

-- Private lessons: the first teacher the catalogue lists for the skill.
-- Workshops: twice a week on the given weekdays (0 = Sunday … 6 = Saturday) at a Cairo time.
insert into demo values
  ('Omar Nabil', 'male', 'guitar', 'dokki', 'Dokki music room', 'private', '1:1 guitar', null, 60, 450, 1, null, null),
  ('Nour Adel', 'female', 'piano', 'maadi', 'Maadi music room', 'private', '1:1 piano', null, 60, 550, 1, null, null),
  ('Lara Hassan', 'female', 'violin', 'dokki', 'Dokki music room', 'private', '1:1 violin', null, 60, 500, 1, null, null),
  ('Fady Nabil', 'male', 'drums', 'maadi', 'Maadi music room', 'private', '1:1 drums', null, 60, 500, 1, null, null),
  ('Lina Adel', 'female', 'flute', 'maadi', 'Maadi music room', 'private', '1:1 flute', null, 60, 450, 1, null, null),
  ('Adham Amin', 'male', 'bass', 'dokki', 'Dokki music room', 'private', '1:1 bass guitar', null, 60, 475, 1, null, null),
  ('Ali Omar', 'male', 'photography', 'downtown', 'Downtown photo studio', 'private', '1:1 camera basics', null, 60, 475, 1, null, null),
  ('Mona Yehia', 'female', 'mobile', 'downtown', 'Downtown photo studio', 'private', '1:1 phone photography', null, 60, 350, 1, null, null),
  ('Reem Omar', 'female', 'portrait', 'zamalek', 'Zamalek photo studio', 'private', '1:1 portrait photography', null, 60, 550, 1, null, null),
  ('Rana Ehab', 'female', 'landscape', 'maadi', 'Maadi Corniche', 'private', '1:1 landscape photography', null, 60, 500, 1, null, null),
  ('Heba Ahmed', 'female', 'arabic', 'zamalek', 'Zamalek café', 'private', 'Private 1:1', null, 60, 400, 1, null, null),
  ('Mariam Aziz', 'female', 'spanish', 'zamalek', 'Zamalek café', 'private', 'Private 1:1', null, 60, 400, 1, null, null),
  ('Luca Rossi', 'male', 'italian', 'zamalek', 'Zamalek café', 'private', 'Private 1:1', null, 60, 400, 1, null, null),
  ('Aya Mori', 'female', 'japanese', 'zamalek', 'Zamalek café', 'private', 'Private 1:1', null, 60, 400, 1, null, null),
  ('Li Chen', 'female', 'mandarin', 'zamalek', 'Zamalek café', 'private', 'Private 1:1', null, 60, 400, 1, null, null),
  ('Salma Fouad', 'female', 'painting', 'zamalek', 'Studio Nile', 'workshop', 'Acrylic painting', 'All levels', 120, 525, 10, '{2,6}', '17:00'),
  ('Karim Saad', 'male', 'sketch', 'downtown', 'Downtown studio', 'workshop', 'Sketching', 'All levels', 120, 350, 10, '{1,4}', '18:30'),
  ('Dalia Mansour', 'female', 'pasta', 'maadi', 'Maadi kitchen', 'workshop', 'Pasta making', 'Beginners', 150, 750, 8, '{3,6}', '18:00'),
  ('Hossam Galal', 'male', 'bread', 'maadi', 'Maadi kitchen', 'workshop', 'Bread making', 'Beginners', 180, 600, 8, '{0,6}', '10:00'),
  ('Noha Fikry', 'female', 'cakes', 'maadi', 'Maadi kitchen', 'workshop', 'Cake decorating', 'Beginners', 150, 700, 8, '{2,4}', '17:30'),
  ('Tamer Fahmy', 'male', 'sushi', 'zamalek', 'Zamalek kitchen', 'workshop', 'Sushi', 'Beginners', 150, 850, 8, '{1,4}', '19:00'),
  ('Yara Sherif', 'female', 'yoga', 'heliopolis', 'Heliopolis studio', 'workshop', 'Yoga', 'All levels', 60, 350, 12, '{0,3}', '08:00'),
  ('Mai Ezzat', 'female', 'pilates', 'heliopolis', 'Heliopolis studio', 'workshop', 'Pilates', 'All levels', 60, 400, 10, '{1,6}', '09:00'),
  ('Ola Ramzy', 'female', 'stretch', 'maadi', 'Maadi Corniche', 'workshop', 'Stretching', 'All levels', 60, 300, 12, '{2,6}', '08:00'),
  ('Ziad Hamdy', 'male', 'meditate', 'zamalek', 'Studio Nile', 'workshop', 'Meditation', 'All levels', 60, 300, 12, '{0,3}', '19:30'),
  ('Nesma Badr', 'female', 'flowers', 'garden-city', 'Garden City flower studio', 'workshop', 'Floristry', 'Beginners', 120, 600, 8, '{4,6}', '16:00'),
  ('Amr Lotfy', 'male', 'plants', 'garden-city', 'Garden City flower studio', 'workshop', 'Houseplants', 'Beginners', 90, 450, 10, '{2,6}', '11:00'),
  ('Hala Samy', 'female', 'terrarium', 'garden-city', 'Garden City flower studio', 'workshop', 'Terrariums', 'Beginners', 120, 550, 8, '{0,4}', '18:00'),
  ('Sherine Kamal', 'female', 'herbs', 'maadi', 'Maadi garden', 'workshop', 'Herb gardening', 'Beginners', 90, 400, 10, '{3,6}', '10:00'),
  ('Rania Helmy', 'female', 'salsa', 'dokki', 'Dokki dance studio', 'workshop', 'Salsa', 'All levels', 90, 400, 14, '{1,4}', '19:30'),
  ('Farida Nassar', 'female', 'ballet', 'zamalek', 'Zamalek dance studio', 'workshop', 'Ballet', 'Beginners', 90, 450, 12, '{0,3}', '18:00'),
  ('Youssef Kamel', 'male', 'hiphop', 'maadi', 'Maadi dance studio', 'workshop', 'Hip-hop', 'All levels', 90, 350, 14, '{2,6}', '17:00');

insert into public.venues (name, area_id, lat, lng)
select distinct on (d.venue) d.venue, d.area, a.lat, a.lng
from demo d join public.areas a on a.id = d.area
where not exists (select 1 from public.venues v where v.name = d.venue);

insert into public.instructors (display_name, gender, verified)
select distinct d.name, d.gender, true
from demo d
where not exists (select 1 from public.instructors i where i.display_name = d.name);

insert into public.instructor_disciplines (instructor_id, discipline_id, levels)
select i.id, d.discipline, coalesce(d.level_label, 'All levels')
from demo d join public.instructors i on i.display_name = d.name
on conflict do nothing;

insert into public.offerings (instructor_id, discipline_id, venue_id, type, title, level_label, duration_min, price_egp, capacity)
select i.id, d.discipline, v.id, d.type, d.title, d.level_label, d.duration, d.price, d.capacity
from demo d
join public.instructors i on i.display_name = d.name
join lateral (select id from public.venues where name = d.venue order by id limit 1) v on true
where not exists (
  select 1 from public.offerings o where o.instructor_id = i.id and o.discipline_id = d.discipline and o.title = d.title
);

-- Weekly days for the workshops that were already there (their seed.sql weekday and time).
insert into demo (title, type, dow, at) values
  ('Wheel-throwing taster', 'workshop', '{6}', '11:00'),
  ('Hand-building: a mug', 'workshop', '{2}', '19:00'),
  ('Glazing day', 'workshop', '{6}', '11:00'),
  ('Watercolour on the Nile', 'workshop', '{6}', '16:30'),
  ('Ruq''ah calligraphy basics', 'workshop', '{0}', '18:00'),
  ('French conversation café', 'workshop', '{0}', '19:00');

-- Dates for the next six weeks, Cairo wall-clock times, never on Fridays. Workshops on their weekdays;
-- private lessons at 09:00, 17:30 and 19:00. Existing dates are left alone.
insert into public.slots (offering_id, starts_at, ends_at, capacity)
select o.id, s.start_at, s.start_at + make_interval(mins => o.duration_min), o.capacity
from public.offerings o
join lateral (
  select ((day::date + t.at) at time zone 'Africa/Cairo') as start_at
  from generate_series(current_date, current_date + 41, interval '1 day') day
  cross join lateral (
    select w.at from demo w where w.title = o.title and w.type = 'workshop' and extract(dow from day)::int = any (w.dow)
    union all
    select h.at from (values (time '09:00'), (time '17:30'), (time '19:00')) h(at) where o.type = 'private'
  ) t
  where extract(dow from day) <> 5
) s on true
where o.published
  and o.type in ('private', 'workshop', 'group')
  and s.start_at > now()
  and not exists (select 1 from public.slots x where x.offering_id = o.id and x.starts_at = s.start_at);

commit;
