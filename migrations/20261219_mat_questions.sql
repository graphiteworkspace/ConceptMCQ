-- MAT segment, kept apart. These rows hold the raw scraped data of the MAT questions
-- (question, all options, answer, explanation, SATT's own tags) so a MAT section can open later
-- ("read these, they come in MAT"). Nothing in the app reads this table yet.
-- The MAT exam tag itself stays in qbank_exams / qbank_question_exams as before.
-- Run after 20261217_question_tags.sql. Import qus-data/satt/tables/mat_questions.csv into it.

create table if not exists public.qbank_mat_questions (
    source_key text primary key,          -- same key as qbank_questions.source_key
    question text not null,
    options jsonb not null,               -- every option, in order
    correct_index int not null,
    explanation text not null default '',
    explanation_type text not null default '',  -- written, ai or empty
    mat_year int,
    mat_unit text not null default '',    -- e.g. MAT-2025
    subject_raw text not null default '', -- SATT's subject name as scraped
    subject text not null default '',     -- the app's subject code
    source_url text not null default '',
    source_tags jsonb not null default '[]'::jsonb,  -- SATT's tags as scraped
    images jsonb not null default '[]'::jsonb,
    show_in_app boolean not null default false,      -- flip to true when the MAT section opens
    created_at timestamptz not null default now()
);
create index if not exists idx_qbank_mat_year_subject on public.qbank_mat_questions (mat_year, subject);

alter table public.qbank_mat_questions enable row level security;

-- Closed for now: only admins read it. Open it with a "show_in_app" policy when the MAT section launches.
drop policy if exists "admins read mat" on public.qbank_mat_questions;
create policy "admins read mat" on public.qbank_mat_questions for select using ((select public.is_admin()));
grant select on public.qbank_mat_questions to authenticated;  -- the policy above still limits rows to admins
