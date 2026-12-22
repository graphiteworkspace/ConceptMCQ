-- Banks as their own list, so an exam knows which bank it belongs to and a question can name every place it appeared.
-- After importing questions or exams run: select public.qbank_refresh_sources();

create table if not exists public.qbank_banks (
    bank_key text primary key,
    name text not null,
    kind text not null check (kind in ('govt', 'private', 'combined')),
    pattern text not null,          -- matched against the exam name, without regard to case
    sort int not null default 100
);
alter table public.qbank_banks enable row level security;
grant select on public.qbank_banks to anon, authenticated;
drop policy if exists "read banks" on public.qbank_banks;
create policy "read banks" on public.qbank_banks for select using (true);

insert into public.qbank_banks (bank_key, name, kind, pattern, sort) values
    ('combined', 'সম্মিলিত ব্যাংক', 'combined', '^combined banks?', 1),
    ('bb', 'বাংলাদেশ ব্যাংক', 'govt', '^(bb |bangladesh bank)', 10),
    ('sonali', 'সোনালী ব্যাংক', 'govt', '^sonali', 11),
    ('janata', 'জনতা ব্যাংক', 'govt', '^janata', 12),
    ('agrani', 'অগ্রণী ব্যাংক', 'govt', '^agrani', 13),
    ('rupali', 'রূপালী ব্যাংক', 'govt', '^rupali', 14),
    ('basic', 'বেসিক ব্যাংক', 'govt', '^basic ', 15),
    ('bdbl', 'বিডিবিএল', 'govt', '^bdbl', 16),
    ('bkb', 'বাংলাদেশ কৃষি ব্যাংক', 'govt', '^bkb ', 17),
    ('rakub', 'রাকাব', 'govt', '^rakub', 18),
    ('karma', 'কর্মসংস্থান ব্যাংক', 'govt', '^karmasangsthan', 19),
    ('pkb', 'প্রবাসী কল্যাণ ব্যাংক', 'govt', '^pkb ', 20),
    ('psb', 'পল্লী সঞ্চয় ব্যাংক', 'govt', '^psb ', 21),
    ('bhbfc', 'হাউস বিল্ডিং ফাইন্যান্স', 'govt', '^bhbfc', 22),
    ('dbbl', 'ডাচ-বাংলা ব্যাংক', 'private', '^dbbl', 40),
    ('jamuna', 'যমুনা ব্যাংক', 'private', '^jamuna', 41),
    ('pubali', 'পূবালী ব্যাংক', 'private', '^pubali', 42),
    ('nrbc', 'এনআরবি ব্যাংক', 'private', '^nrb', 43),
    ('global', 'গ্লোবাল ইসলামী ব্যাংক', 'private', '^global islami', 44),
    ('premier', 'প্রিমিয়ার ব্যাংক', 'private', '^premier', 45),
    ('uttara', 'উত্তরা ব্যাংক', 'private', '^uttara', 46),
    ('sibl', 'সোশ্যাল ইসলামী ব্যাংক', 'private', '^sibl', 47),
    ('sjibl', 'শাহ্‌জালাল ইসলামী ব্যাংক', 'private', '^sjibl', 48),
    ('ibbl', 'ইসলামী ব্যাংক', 'private', '^ibbl', 49),
    ('aibl', 'আল-আরাফাহ্ ব্যাংক', 'private', '^al-arafah', 50),
    ('mtb', 'মিউচুয়াল ট্রাস্ট ব্যাংক', 'private', '^mtb', 51),
    ('midland', 'মিডল্যান্ড ব্যাংক', 'private', '^midland', 52),
    ('exim', 'এক্সিম ব্যাংক', 'private', '^exim', 53),
    ('one', 'ওয়ান ব্যাংক', 'private', '^one ', 54),
    ('city', 'সিটি ব্যাংক', 'private', '^city ', 55),
    ('southeast', 'সাউথইস্ট ব্যাংক', 'private', '^southeast', 56),
    ('mercantile', 'মার্কেন্টাইল ব্যাংক', 'private', '^mercantile', 57),
    ('ific', 'আইএফআইসি ব্যাংক', 'private', '^ific', 58),
    ('asia', 'ব্যাংক এশিয়া', 'private', '^bank asia', 59),
    ('ab', 'এবি ব্যাংক', 'private', '^ab ', 60),
    ('grameen', 'গ্রামীণ ব্যাংক', 'private', '^grameen', 61)
on conflict (bank_key) do update set name = excluded.name, kind = excluded.kind, pattern = excluded.pattern, sort = excluded.sort;

alter table public.qbank_exams add column if not exists bank_key text references public.qbank_banks (bank_key);
alter table public.qbank_questions add column if not exists appeared_in text not null default '';

-- run by the owner after an import; not open to the app
create or replace function public.qbank_refresh_sources()
returns void
language sql security definer set search_path = ''
as $$
    update public.qbank_exams e
    set bank_key = (select b.bank_key from public.qbank_banks b where e.name ~* b.pattern order by b.sort limit 1)
    where true;

    with labelled as (
        select distinct l.source_key, coalesce(e.year, 0) as year,
               case when b.bank_key is null then e.name
                    else b.name || coalesce(' ' || translate(e.year::text, '0123456789', '০১২৩৪৫৬৭৮৯'), '') end as label
        from public.qbank_question_exams l
        join public.qbank_exams e on e.exam_key = l.exam_key
        left join public.qbank_banks b on b.bank_key = e.bank_key
    ), ranked as (
        select source_key, label, row_number() over (partition by source_key order by year desc, label) as n,
               count(*) over (partition by source_key) as total
        from (select source_key, label, max(year) as year from labelled group by source_key, label) x
    ), joined as (
        select source_key, string_agg(label, ' • ' order by n) filter (where n <= 4)
               || case when max(total) > 4 then ' • আরও ' || translate((max(total) - 4)::text, '0123456789', '০১২৩৪৫৬৭৮৯') || 'টি' else '' end as text
        from ranked group by source_key
    )
    update public.qbank_questions q set appeared_in = j.text from joined j where q.source_key = j.source_key;
$$;
revoke execute on function public.qbank_refresh_sources() from public, anon, authenticated;

drop function if exists public.qbank_exam_list(text);
create function public.qbank_exam_list(p_category text)
returns table (exam_key text, name text, organisation text, year int, total bigint, bank_key text, bank_name text, bank_kind text)
language sql stable security definer set search_path = ''
as $$
    select e.exam_key, e.name, e.organisation, e.year, count(*), e.bank_key, b.name, b.kind
    from public.qbank_exams e
    join public.qbank_question_exams l on l.exam_key = e.exam_key
    left join public.qbank_banks b on b.bank_key = e.bank_key
    where e.category = p_category
    group by e.exam_key, b.bank_key;
$$;
grant execute on function public.qbank_exam_list(text) to anon, authenticated;

-- pictures of the imported questions; upload them through the dashboard
insert into storage.buckets (id, name, public) values ('qbank', 'qbank', true) on conflict (id) do nothing;
