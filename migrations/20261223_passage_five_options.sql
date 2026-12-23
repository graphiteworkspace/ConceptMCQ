-- Passage questions and five-option questions.
-- qbank_sample lists the columns by name, so it is made again in the same transaction.
begin;

alter table public.qbank_questions add column if not exists passage text default '';

alter table public.qbank_questions drop constraint if exists qbank_questions_options_check;
alter table public.qbank_questions add constraint qbank_questions_options_check
    check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 4 and 5);
alter table public.qbank_questions drop constraint if exists qbank_questions_correct_index_check;
alter table public.qbank_questions add constraint qbank_questions_correct_index_check
    check (correct_index between 0 and 4 and correct_index < jsonb_array_length(options));

create or replace function public.qbank_sample(p_subjects text[], p_exam_types text[], p_per_subject int default 40)
returns setof public.qbank_questions
language sql stable security invoker set search_path = ''
as $$
    select id, source_key, question, options, correct_index, explanation, subject, sub_subject, chapter, topic,
           exam_type, access, images, verified, quality_flag, source, created_at, appeared_in, passage
    from (
        select q.*, row_number() over (partition by q.subject order by random()) as n
        from public.qbank_questions q
        where q.subject = any (p_subjects) and public.qbank_in_mode(q.source_key, q.exam_type, p_exam_types)
    ) s
    where s.n <= least(greatest(coalesce(p_per_subject, 40), 1), 200);
$$;

commit;
