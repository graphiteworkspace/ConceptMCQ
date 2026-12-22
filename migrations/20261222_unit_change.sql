-- "বিভাগ পরিবর্তন" (bp_unit) is a unit a student can pick, so the unit checks must accept it.
alter table public.profiles drop constraint if exists profiles_unit_ok;
alter table public.profiles add constraint profiles_unit_ok check (unit in ('', 'a_unit', 'b_unit', 'c_unit', 'med_core', 'bp_unit'));
alter table public.profiles drop constraint if exists profiles_second_unit_ok;
alter table public.profiles add constraint profiles_second_unit_ok check (second_unit in ('', 'a_unit', 'b_unit', 'c_unit', 'med_core', 'bp_unit'));
alter table public.onboarding_events drop constraint if exists onboarding_events_unit_check;
alter table public.onboarding_events add constraint onboarding_events_unit_check check (unit in ('a_unit', 'b_unit', 'c_unit', 'med_core', 'bp_unit'));
