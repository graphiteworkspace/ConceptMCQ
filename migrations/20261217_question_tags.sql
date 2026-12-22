-- Exams and topics as their own tables, so one question can carry any number of them.
-- Run after 20261216_question_bank_accounts_payments.sql (it creates qbank_questions).
-- Import the CSV files of qus-data/satt/tables in this order:
--   questions -> qbank_questions, exams -> qbank_exams, topics -> qbank_topics,
--   question_exams -> qbank_question_exams, question_topics -> qbank_question_topics

create table if not exists public.qbank_exams (
    exam_key text primary key,              -- one exam, e.g. the 28th BCS preliminary
    name text not null,
    organisation text not null default '',  -- BCS, DU, MAT, ...
    organisation_key text not null default '',
    category text not null default '',      -- admission or job
    year int
);
create index if not exists idx_qbank_exams_organisation on public.qbank_exams (organisation_key, year);
create index if not exists idx_qbank_exams_category on public.qbank_exams (category);

create table if not exists public.qbank_topics (
    topic_key text primary key,
    name text not null,
    parent_key text references public.qbank_topics (topic_key)  -- চর্যাপদ -> বাংলা সাহিত্য -> বাংলা
);
create index if not exists idx_qbank_topics_parent on public.qbank_topics (parent_key);

create table if not exists public.qbank_question_exams (
    source_key text not null references public.qbank_questions (source_key) on delete cascade,
    exam_key text not null references public.qbank_exams (exam_key) on delete cascade,
    primary key (source_key, exam_key)
);
create index if not exists idx_qbank_question_exams_exam on public.qbank_question_exams (exam_key);

create table if not exists public.qbank_question_topics (
    source_key text not null references public.qbank_questions (source_key) on delete cascade,
    topic_key text not null references public.qbank_topics (topic_key) on delete cascade,
    primary key (source_key, topic_key)
);
create index if not exists idx_qbank_question_topics_topic on public.qbank_question_topics (topic_key);

alter table public.qbank_exams enable row level security;
alter table public.qbank_topics enable row level security;
alter table public.qbank_question_exams enable row level security;
alter table public.qbank_question_topics enable row level security;

grant select on public.qbank_exams, public.qbank_topics, public.qbank_question_exams, public.qbank_question_topics to anon, authenticated;

drop policy if exists "read exams" on public.qbank_exams;
create policy "read exams" on public.qbank_exams for select using (true);

drop policy if exists "read topics" on public.qbank_topics;
create policy "read topics" on public.qbank_topics for select using (true);

-- Links show only for questions the reader may see (the policy on qbank_questions decides that)
drop policy if exists "read links of readable questions" on public.qbank_question_exams;
create policy "read links of readable questions" on public.qbank_question_exams for select
    using (exists (select 1 from public.qbank_questions q where q.source_key = qbank_question_exams.source_key));

drop policy if exists "read links of readable questions" on public.qbank_question_topics;
create policy "read links of readable questions" on public.qbank_question_topics for select
    using (exists (select 1 from public.qbank_questions q where q.source_key = qbank_question_topics.source_key));
