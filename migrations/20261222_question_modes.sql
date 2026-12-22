-- Which mode a question belongs to (admission, job or both) follows the exams it is linked to.
-- A question first saved from an admission bank and later seen in a BCS paper shows in both.

create or replace function public.qbank_in_mode(q_key text, q_exam_type text, p_types text[])
returns boolean
language sql stable security definer set search_path = ''
as $$
    select q_exam_type = any (p_types) or exists (
        select 1
        from public.qbank_question_exams l
        join public.qbank_exams e on e.exam_key = l.exam_key
        where l.source_key = q_key
          and ((e.category = 'job' and 'job' = any (p_types))
            or (e.category = 'admission' and p_types && array['university_admission', 'medical_admission', 'engineering_admission']))
    );
$$;

create or replace function public.qbank_mode_counts(p_exam_types text[])
returns table (subject text, total bigint, free bigint)
language sql stable security definer set search_path = ''
as $$
    select q.subject, count(*), count(*) filter (where q.access = 'free')
    from public.qbank_questions q
    where public.qbank_in_mode(q.source_key, q.exam_type, p_exam_types)
    group by q.subject;
$$;

create or replace function public.qbank_sample(p_subjects text[], p_exam_types text[], p_per_subject int default 40)
returns setof public.qbank_questions
language sql stable security invoker set search_path = ''
as $$
    select id, source_key, question, options, correct_index, explanation, subject, sub_subject, chapter, topic,
           exam_type, access, images, verified, quality_flag, source, created_at
    from (
        select q.*, row_number() over (partition by q.subject order by random()) as n
        from public.qbank_questions q
        where q.subject = any (p_subjects) and public.qbank_in_mode(q.source_key, q.exam_type, p_exam_types)
    ) s
    where s.n <= least(greatest(coalesce(p_per_subject, 40), 1), 200);
$$;

grant execute on function public.qbank_in_mode(text, text, text[]) to anon, authenticated;
grant execute on function public.qbank_mode_counts(text[]) to anon, authenticated;
