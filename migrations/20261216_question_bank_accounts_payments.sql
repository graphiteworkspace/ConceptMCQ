-- ==============================================================================
-- MIGRATION: question bank, accounts, manual bKash payments
-- Date: 2026-12-16
--
-- NOT RUN YET. Open the Supabase SQL Editor, paste this whole file and run it once.
-- It is safe to run again. See docs/setup-login-payment.md for the steps around it.
--
-- What it creates
--   qbank_questions      the questions (free ones are public, premium ones need a subscription)
--   qbank_appearances    which university / year a question appeared in (filled from Satt Academy later)
--   profiles             one row per signed-in student (unit, target universities, phone)
--   plans                packages a student can buy
--   app_settings         the bKash number and note shown on the payment page
--   payment_requests     "I sent money, here is the Transaction ID"
--   subscriptions        who has Premium and until when
--   admins               who may approve payments
--   onboarding_events    anonymous "unit + university" counts, no names
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Helpers
-- ------------------------------------------------------------------------------
create table if not exists public.admins (
    user_id uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
    select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

create table if not exists public.subscriptions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    plan_id uuid,
    payment_id uuid,
    starts_at timestamptz not null default now(),
    ends_at timestamptz not null,
    status text not null default 'active' check (status in ('active', 'cancelled')),
    created_at timestamptz not null default now()
);
create index if not exists idx_subscriptions_user on public.subscriptions (user_id, ends_at desc);

create or replace function public.is_premium()
returns boolean
language sql stable security definer set search_path = ''
as $$
    select public.is_admin() or exists (
        select 1 from public.subscriptions
        where user_id = (select auth.uid()) and status = 'active' and ends_at > now()
    );
$$;

-- ------------------------------------------------------------------------------
-- 2. Question bank
-- ------------------------------------------------------------------------------
-- Empty cells in a CSV import arrive as NULL, so the text columns below allow NULL.
create table if not exists public.qbank_questions (
    id uuid primary key default gen_random_uuid(),
    source_key text not null unique,              -- where it came from, also stops double imports
    question text not null,                       -- safe HTML (text is escaped, MathML allowed)
    options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
    correct_index smallint not null check (correct_index between 0 and 3),
    explanation text default '',
    subject text not null,                        -- physics, chemistry, math, biology, bangla, english, ...
    sub_subject text default '',         -- botany / zoology / grammar / literature
    chapter text default '',
    topic text default '',
    exam_type text not null,                      -- university_admission, medical_admission, engineering_admission, hsc, job
    access text not null default 'premium' check (access in ('free', 'premium')),
    images jsonb not null default '[]'::jsonb,    -- file names of figures, kept in Storage
    verified boolean not null default false,
    quality_flag text default '',
    source text default '',
    created_at timestamptz not null default now()
);
create index if not exists idx_qbank_subject_exam on public.qbank_questions (subject, exam_type, access);

create table if not exists public.qbank_appearances (
    id bigint generated always as identity primary key,
    question_id uuid not null references public.qbank_questions (id) on delete cascade,
    university text not null,
    unit text not null default '',
    year int,
    session text not null default ''
);
create index if not exists idx_qbank_appearances_question on public.qbank_appearances (question_id);
create index if not exists idx_qbank_appearances_university on public.qbank_appearances (university, year);

alter table public.qbank_questions enable row level security;
alter table public.qbank_appearances enable row level security;

-- Free questions: everyone. Premium questions: only with an active subscription.
drop policy if exists "read free or premium" on public.qbank_questions;
create policy "read free or premium" on public.qbank_questions for select
    using (access = 'free' or (select public.is_premium()));

drop policy if exists "read appearances of readable questions" on public.qbank_appearances;
create policy "read appearances of readable questions" on public.qbank_appearances for select
    using (exists (select 1 from public.qbank_questions q where q.id = question_id));

-- How many questions exist, so the app can show "+N more in Premium" without exposing them
create or replace function public.qbank_counts()
returns table (subject text, exam_type text, total bigint, free bigint)
language sql stable security definer set search_path = ''
as $$
    select q.subject, q.exam_type, count(*), count(*) filter (where q.access = 'free')
    from public.qbank_questions q
    group by q.subject, q.exam_type;
$$;

-- A random handful per subject; row level security decides what the caller may see
create or replace function public.qbank_sample(p_subjects text[], p_exam_types text[], p_per_subject int default 40)
returns setof public.qbank_questions
language sql stable security invoker set search_path = ''
as $$
    select id, source_key, question, options, correct_index, explanation, subject, sub_subject, chapter, topic,
           exam_type, access, images, verified, quality_flag, source, created_at
    from (
        select q.*, row_number() over (partition by q.subject order by random()) as n
        from public.qbank_questions q
        where q.subject = any (p_subjects) and q.exam_type = any (p_exam_types)
    ) s
    where s.n <= least(greatest(coalesce(p_per_subject, 40), 1), 200);
$$;

-- ------------------------------------------------------------------------------
-- 3. Profiles (created by a trigger when someone first signs in)
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    email text,
    full_name text not null default '',
    phone text not null default '',
    unit text not null default '',
    universities text[] not null default '{}',
    hsc_batch text not null default '',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint profiles_unit_ok check (unit in ('', 'a_unit', 'b_unit', 'c_unit', 'med_core')),
    constraint profiles_phone_ok check (phone = '' or phone ~ '^01[3-9][0-9]{8}$'),
    constraint profiles_universities_ok check (cardinality(universities) <= 8)
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
    insert into public.profiles (id, email, full_name)
    values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''))
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
    for each row execute function public.handle_new_user();

-- Students edit their own row, but never their own email
create or replace function public.profiles_touch()
returns trigger language plpgsql set search_path = ''
as $$
begin
    new.email := old.email;
    new.id := old.id;
    new.updated_at := now();
    return new;
end;
$$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
    for each row execute function public.profiles_touch();

alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select
    using ((select auth.uid()) = id or (select public.is_admin()));
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update
    using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- ------------------------------------------------------------------------------
-- 4. Packages, settings, payments
-- ------------------------------------------------------------------------------
create table if not exists public.plans (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    description text not null default '',
    price_bdt int not null check (price_bdt > 0),
    duration_days int not null check (duration_days > 0),
    sort_order int not null default 0,
    active boolean not null default false,
    created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
    key text primary key,
    value text not null default ''
);

create table if not exists public.payment_requests (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    plan_id uuid not null references public.plans (id),
    amount_bdt int not null,
    trx_id text not null,
    sender_number text not null,
    status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
    reject_reason text not null default '',
    created_at timestamptz not null default now(),
    reviewed_at timestamptz,
    reviewed_by uuid references auth.users (id)
);
-- One Transaction ID can be used once, whoever sends it
create unique index if not exists uq_payment_trx on public.payment_requests (trx_id);
create index if not exists idx_payment_status on public.payment_requests (status, created_at);
create index if not exists idx_payment_user on public.payment_requests (user_id, created_at desc);

alter table public.plans enable row level security;
alter table public.app_settings enable row level security;
alter table public.payment_requests enable row level security;
alter table public.subscriptions enable row level security;
alter table public.admins enable row level security;

drop policy if exists "read active plans" on public.plans;
create policy "read active plans" on public.plans for select using (active or (select public.is_admin()));
drop policy if exists "read settings" on public.app_settings;
create policy "read settings" on public.app_settings for select using (true);
drop policy if exists "read own payments" on public.payment_requests;
create policy "read own payments" on public.payment_requests for select
    using ((select auth.uid()) = user_id or (select public.is_admin()));
drop policy if exists "read own subscriptions" on public.subscriptions;
create policy "read own subscriptions" on public.subscriptions for select
    using ((select auth.uid()) = user_id or (select public.is_admin()));
drop policy if exists "admins see admins" on public.admins;
create policy "admins see admins" on public.admins for select using ((select public.is_admin()));
-- No insert / update / delete policies on purpose: changes go through the functions below.

-- Student: "I sent the money"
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

-- Admin: approve or reject
create or replace function public.review_payment(p_id uuid, p_approve boolean, p_reason text default '')
returns public.payment_requests
language plpgsql security definer set search_path = ''
as $$
declare
    v_row public.payment_requests;
    v_plan public.plans;
    v_start timestamptz;
begin
    if not public.is_admin() then raise exception 'not_admin'; end if;
    select * into v_row from public.payment_requests where id = p_id for update;
    if not found then raise exception 'not_found'; end if;
    if v_row.status <> 'pending' then raise exception 'already_reviewed'; end if;

    if p_approve then
        select * into v_plan from public.plans where id = v_row.plan_id;
        -- Buying again before the end adds on top of the remaining time
        select greatest(now(), coalesce(max(ends_at), now())) into v_start
        from public.subscriptions where user_id = v_row.user_id and status = 'active';
        insert into public.subscriptions (user_id, plan_id, payment_id, starts_at, ends_at)
        values (v_row.user_id, v_row.plan_id, v_row.id, v_start, v_start + make_interval(days => v_plan.duration_days));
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

-- Admin list with names, newest first
create or replace function public.admin_payments(p_status text default 'pending')
returns table (
    id uuid, created_at timestamptz, status text, amount_bdt int, trx_id text, sender_number text,
    reject_reason text, plan_name text, full_name text, email text, phone text, reviewed_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
begin
    if not public.is_admin() then raise exception 'not_admin'; end if;
    return query
    select r.id, r.created_at, r.status, r.amount_bdt, r.trx_id, r.sender_number, r.reject_reason,
           pl.name, pr.full_name, pr.email, pr.phone, r.reviewed_at
    from public.payment_requests r
    join public.plans pl on pl.id = r.plan_id
    left join public.profiles pr on pr.id = r.user_id
    where p_status = 'all' or r.status = p_status
    order by r.created_at desc
    limit 200;
end;
$$;

-- ------------------------------------------------------------------------------
-- 5. Anonymous counts: which unit and university students pick (no names, no ids)
-- ------------------------------------------------------------------------------
create table if not exists public.onboarding_events (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    unit text not null check (unit in ('a_unit', 'b_unit', 'c_unit', 'med_core')),
    universities text[] not null default '{}' check (cardinality(universities) <= 8)
);
alter table public.onboarding_events enable row level security;
drop policy if exists "anyone may add a count" on public.onboarding_events;
create policy "anyone may add a count" on public.onboarding_events for insert with check (true);
drop policy if exists "admins read counts" on public.onboarding_events;
create policy "admins read counts" on public.onboarding_events for select using ((select public.is_admin()));

-- ------------------------------------------------------------------------------
-- 6. Who can do what
-- ------------------------------------------------------------------------------
revoke all on public.qbank_questions, public.qbank_appearances, public.profiles, public.plans,
    public.app_settings, public.payment_requests, public.subscriptions, public.admins,
    public.onboarding_events from anon, authenticated;

grant select on public.qbank_questions, public.qbank_appearances, public.plans, public.app_settings to anon, authenticated;
grant select on public.profiles, public.payment_requests, public.subscriptions, public.admins to authenticated;
grant update (full_name, phone, unit, universities, hsc_batch) on public.profiles to authenticated;
grant insert on public.onboarding_events to anon, authenticated;
grant select on public.onboarding_events to authenticated;   -- row level security limits it to admins

revoke execute on all functions in schema public from public;
grant execute on function public.qbank_counts() to anon, authenticated;
grant execute on function public.qbank_sample(text[], text[], int) to anon, authenticated;
grant execute on function public.is_premium() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.submit_payment(uuid, text, text) to authenticated;
grant execute on function public.review_payment(uuid, boolean, text) to authenticated;
grant execute on function public.admin_payments(text) to authenticated;

-- ------------------------------------------------------------------------------
-- 7. Starting values. Edit them in Table Editor, nothing here is final.
-- ------------------------------------------------------------------------------
insert into public.app_settings (key, value) values
    ('bkash_number', ''),
    ('bkash_note', 'Send Money করুন, তারপর Transaction ID দিন।'),
    ('support_whatsapp', '')
on conflict (key) do nothing;

insert into public.plans (name, description, price_bdt, duration_days, sort_order, active)
select * from (values
    ('Premium ১ মাস', 'সব প্রশ্ন, ব্যাখ্যাসহ', 99, 30, 1, false),
    ('Premium ৬ মাস', 'সব প্রশ্ন, ব্যাখ্যাসহ', 449, 180, 2, false)
) as v (name, description, price_bdt, duration_days, sort_order, active)
where not exists (select 1 from public.plans);

-- After your first Google login, make yourself an admin (replace the email, remove the --):
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
