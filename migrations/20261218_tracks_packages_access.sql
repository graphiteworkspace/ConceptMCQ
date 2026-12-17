-- Tracks (admission, job), unit packages and the paywall switch.
-- Run AFTER 20261216_question_bank_accounts_payments.sql and 20261217_question_tags.sql.
-- NOT RUN YET. Safe to run twice.
--
-- The paywall switch is app_settings.paywall_enabled. While it is 'false' everything is open
-- to everyone, exactly as if no packages existed. To turn the locks on later:
--   update public.app_settings set value = 'true' where key = 'paywall_enabled';
-- and activate the plans in Table Editor. No app change is needed.

-- ------------------------------------------------------------------------------
-- 1. The switch
-- ------------------------------------------------------------------------------
insert into public.app_settings (key, value) values
    ('paywall_enabled', 'false'),
    ('season_label', '২০২৬-২৭ ভর্তি মৌসুম')
on conflict (key) do nothing;

create or replace function public.paywall_on()
returns boolean
language sql stable security definer set search_path = ''
as $$
    select coalesce((select value = 'true' from public.app_settings where key = 'paywall_enabled'), false);
$$;

-- ------------------------------------------------------------------------------
-- 2. What the student picked: goal, job target, second unit (বিভাগ পরিবর্তন)
-- ------------------------------------------------------------------------------
alter table public.profiles add column if not exists track text not null default '';
alter table public.profiles add column if not exists job_target text not null default '';
alter table public.profiles add column if not exists second_unit text not null default '';

alter table public.profiles drop constraint if exists profiles_track_ok;
alter table public.profiles add constraint profiles_track_ok check (track in ('', 'admission', 'job'));
alter table public.profiles drop constraint if exists profiles_job_target_ok;
alter table public.profiles add constraint profiles_job_target_ok check (job_target in ('', 'bcs', 'bank', 'primary', 'other'));
alter table public.profiles drop constraint if exists profiles_second_unit_ok;
alter table public.profiles add constraint profiles_second_unit_ok check (second_unit in ('', 'a_unit', 'b_unit', 'c_unit', 'med_core'));

-- ------------------------------------------------------------------------------
-- 3. Plans: a kind, and either a number of days or a fixed end date (admission season)
-- ------------------------------------------------------------------------------
alter table public.plans add column if not exists kind text not null default 'unit';
alter table public.plans add column if not exists valid_until timestamptz;
alter table public.plans alter column duration_days drop not null;

alter table public.plans drop constraint if exists plans_duration_days_check;
alter table public.plans drop constraint if exists plans_duration_ok;
alter table public.plans add constraint plans_duration_ok check (duration_days is null or duration_days > 0);
alter table public.plans drop constraint if exists plans_term_ok;
alter table public.plans add constraint plans_term_ok check (duration_days is not null or valid_until is not null);
alter table public.plans drop constraint if exists plans_kind_ok;
alter table public.plans add constraint plans_kind_ok check (kind in ('unit', 'second_unit', 'job', 'max'));

-- What a plan opens. unit = null means the whole track.
create table if not exists public.plan_scopes (
    id uuid primary key default gen_random_uuid(),
    plan_id uuid not null references public.plans (id) on delete cascade,
    track text not null check (track in ('admission', 'job', 'school')),
    unit text check (unit is null or unit in ('a_unit', 'b_unit', 'c_unit', 'med_core'))
);
create unique index if not exists uq_plan_scope on public.plan_scopes (plan_id, track, coalesce(unit, ''));
create index if not exists idx_plan_scopes_plan on public.plan_scopes (plan_id);

alter table public.plan_scopes enable row level security;
drop policy if exists "read scopes of readable plans" on public.plan_scopes;
create policy "read scopes of readable plans" on public.plan_scopes for select
    using (exists (select 1 from public.plans p where p.id = plan_id));

-- ------------------------------------------------------------------------------
-- 4. Who may open what
-- ------------------------------------------------------------------------------
-- Old rule used by the question table policy: open to all while the paywall is off.
create or replace function public.is_premium()
returns boolean
language sql stable security definer set search_path = ''
as $$
    select public.paywall_on() is not true
        or public.is_admin()
        or exists (
            select 1 from public.subscriptions
            where user_id = (select auth.uid()) and status = 'active' and ends_at > now()
        );
$$;

-- The one place that answers "may this student open this?"
create or replace function public.can_access(p_track text, p_unit text default null)
returns boolean
language sql stable security definer set search_path = ''
as $$
    select public.paywall_on() is not true
        or public.is_admin()
        or exists (
            select 1
            from public.subscriptions s
            join public.plan_scopes ps on ps.plan_id = s.plan_id
            where s.user_id = (select auth.uid()) and s.status = 'active' and s.ends_at > now()
              and ps.track = p_track and (ps.unit is null or ps.unit = p_unit)
        );
$$;

-- What the app needs to draw locks. Works signed out too (then scopes is empty).
create or replace function public.my_access()
returns jsonb
language sql stable security definer set search_path = ''
as $$
    select jsonb_build_object(
        'paywall', public.paywall_on(),
        'all', public.is_admin(),
        'scopes', coalesce((
            select jsonb_agg(distinct jsonb_build_object('track', ps.track, 'unit', ps.unit))
            from public.subscriptions s
            join public.plan_scopes ps on ps.plan_id = s.plan_id
            where s.user_id = (select auth.uid()) and s.status = 'active' and s.ends_at > now()
        ), '[]'::jsonb)
    );
$$;

grant execute on function public.paywall_on() to anon, authenticated;
grant execute on function public.can_access(text, text) to anon, authenticated;
grant execute on function public.my_access() to anon, authenticated;

-- ------------------------------------------------------------------------------
-- 5. Payments understand seasonal plans and the second-unit price
-- ------------------------------------------------------------------------------
create or replace function public.submit_payment(p_plan uuid, p_trx text, p_sender text)
returns public.payment_requests
language plpgsql security definer set search_path = ''
as $$
declare
    v_user uuid := (select auth.uid());
    v_plan public.plans;
    v_trx text := upper(regexp_replace(coalesce(p_trx, ''), '\s', '', 'g'));
    v_sender text := regexp_replace(coalesce(p_sender, ''), '[\s-]', '', 'g');
    v_row public.payment_requests;
begin
    if v_user is null then raise exception 'login_required'; end if;
    select * into v_plan from public.plans where id = p_plan and active;
    if not found then raise exception 'plan_not_found'; end if;
    if v_trx !~ '^[A-Z0-9]{6,20}$' then raise exception 'bad_trx'; end if;
    if v_sender !~ '^01[3-9][0-9]{8}$' then raise exception 'bad_sender'; end if;

    -- Second unit only for someone who already holds a unit pack
    if v_plan.kind = 'second_unit' and not exists (
        select 1 from public.subscriptions s join public.plans p on p.id = s.plan_id
        where s.user_id = v_user and s.status = 'active' and s.ends_at > now() and p.kind in ('unit', 'max')
    ) then
        raise exception 'need_unit_pack';
    end if;
    -- A season pack that is still running is not bought twice
    if v_plan.valid_until is not null and exists (
        select 1 from public.subscriptions s
        where s.user_id = v_user and s.plan_id = v_plan.id and s.status = 'active' and s.ends_at > now()
    ) then
        raise exception 'already_active';
    end if;

    if (select count(*) from public.payment_requests where user_id = v_user and status = 'pending') >= 3 then
        raise exception 'too_many_pending';
    end if;
    begin
        insert into public.payment_requests (user_id, plan_id, amount_bdt, trx_id, sender_number)
        values (v_user, v_plan.id, v_plan.price_bdt, v_trx, v_sender)
        returning * into v_row;
    exception when unique_violation then
        raise exception 'trx_used';
    end;
    return v_row;
end;
$$;

create or replace function public.review_payment(p_id uuid, p_approve boolean, p_reason text default '')
returns public.payment_requests
language plpgsql security definer set search_path = ''
as $$
declare
    v_row public.payment_requests;
    v_plan public.plans;
    v_start timestamptz;
    v_end timestamptz;
begin
    if not public.is_admin() then raise exception 'not_admin'; end if;
    select * into v_row from public.payment_requests where id = p_id for update;
    if not found then raise exception 'not_found'; end if;
    if v_row.status <> 'pending' then raise exception 'already_reviewed'; end if;

    if p_approve then
        select * into v_plan from public.plans where id = v_row.plan_id;
        if v_plan.valid_until is not null then
            -- Season pack: runs until the fixed date
            v_start := now();
            v_end := v_plan.valid_until;
        else
            -- Months pack: buying the same pack again adds on top of what is left of it
            select greatest(now(), coalesce(max(ends_at), now())) into v_start
            from public.subscriptions
            where user_id = v_row.user_id and plan_id = v_row.plan_id and status = 'active';
            v_end := v_start + make_interval(days => v_plan.duration_days);
        end if;
        insert into public.subscriptions (user_id, plan_id, payment_id, starts_at, ends_at)
        values (v_row.user_id, v_row.plan_id, v_row.id, v_start, v_end);
    end if;

    update public.payment_requests
    set status = case when p_approve then 'approved' else 'rejected' end,
        reject_reason = case when p_approve then '' else left(coalesce(p_reason, ''), 200) end,
        reviewed_at = now(), reviewed_by = (select auth.uid())
    where id = p_id
    returning * into v_row;
    return v_row;
end;
$$;

-- ------------------------------------------------------------------------------
-- 6. Starting packages. All inactive: edit prices and the end date, then activate.
--    Job and Max have no price yet, so they are not added here.
-- ------------------------------------------------------------------------------
-- The two placeholder plans from the first migration are not used any more
delete from public.plans p
where p.name in ('Premium ১ মাস', 'Premium ৬ মাস') and not p.active
  and not exists (select 1 from public.payment_requests r where r.plan_id = p.id)
  and not exists (select 1 from public.subscriptions s where s.plan_id = p.id);

insert into public.plans (name, description, kind, price_bdt, duration_days, valid_until, sort_order, active)
select v.name, v.description, v.kind, v.price, null, timestamptz '2027-08-31 23:59:59+06', v.sort_order, false
from (values
    ('ক ইউনিট (বিজ্ঞান)', 'ক-এর বিগত প্রশ্ন, বিষয় ও অধ্যায়ভিত্তিক অনুশীলন, মডেল টেস্ট', 'unit', 199, 1),
    ('খ ইউনিট (মানবিক)', 'খ-এর বিগত প্রশ্ন, বিষয় ও অধ্যায়ভিত্তিক অনুশীলন, মডেল টেস্ট', 'unit', 199, 2),
    ('গ ইউনিট (ব্যবসায়)', 'গ-এর বিগত প্রশ্ন, বিষয় ও অধ্যায়ভিত্তিক অনুশীলন, মডেল টেস্ট', 'unit', 199, 3),
    ('মেডিকেল', 'মেডিকেলের বিগত প্রশ্ন, বিষয় ও অধ্যায়ভিত্তিক অনুশীলন, মডেল টেস্ট', 'unit', 199, 4),
    ('দ্বিতীয় ইউনিট: ক', 'বিভাগ পরিবর্তনের জন্য, ইউনিট প্যাক থাকলে', 'second_unit', 99, 5),
    ('দ্বিতীয় ইউনিট: খ', 'বিভাগ পরিবর্তনের জন্য, ইউনিট প্যাক থাকলে', 'second_unit', 99, 6),
    ('দ্বিতীয় ইউনিট: গ', 'বিভাগ পরিবর্তনের জন্য, ইউনিট প্যাক থাকলে', 'second_unit', 99, 7),
    ('দ্বিতীয় ইউনিট: মেডিকেল', 'বিভাগ পরিবর্তনের জন্য, ইউনিট প্যাক থাকলে', 'second_unit', 99, 8)
) as v (name, description, kind, price, sort_order)
where not exists (select 1 from public.plans x where x.name = v.name);

insert into public.plan_scopes (plan_id, track, unit)
select p.id, 'admission', m.unit
from public.plans p
join (values
    ('ক ইউনিট (বিজ্ঞান)', 'a_unit'), ('খ ইউনিট (মানবিক)', 'b_unit'), ('গ ইউনিট (ব্যবসায়)', 'c_unit'), ('মেডিকেল', 'med_core'),
    ('দ্বিতীয় ইউনিট: ক', 'a_unit'), ('দ্বিতীয় ইউনিট: খ', 'b_unit'), ('দ্বিতীয় ইউনিট: গ', 'c_unit'), ('দ্বিতীয় ইউনিট: মেডিকেল', 'med_core')
) as m (name, unit) on m.name = p.name
on conflict do nothing;
