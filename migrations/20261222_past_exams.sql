-- Question bank by exam: the exams that have questions, their subjects, and their questions.

create or replace function public.qbank_exam_list(p_category text)
returns table (exam_key text, name text, organisation text, year int, total bigint)
language sql stable security definer set search_path = ''
as $$
    select e.exam_key, e.name, e.organisation, e.year, count(*)
    from public.qbank_exams e
    join public.qbank_question_exams l on l.exam_key = e.exam_key
    where e.category = p_category
    group by e.exam_key;
$$;

create or replace function public.qbank_exam_subjects(p_exams text[])
returns table (subject text, total bigint)
language sql stable security definer set search_path = ''
as $$
    select q.subject, count(*)
    from public.qbank_questions q
    where exists (select 1 from public.qbank_question_exams l where l.source_key = q.source_key and l.exam_key = any (p_exams))
    group by q.subject;
$$;

-- invoker: the reader gets only the questions the policy on qbank_questions allows
create or replace function public.qbank_exam_questions(p_exams text[], p_subject text default null, p_offset int default 0, p_limit int default 20)
returns setof public.qbank_questions
language sql stable security invoker set search_path = ''
as $$
    select q.*
    from public.qbank_questions q
    where exists (select 1 from public.qbank_question_exams l where l.source_key = q.source_key and l.exam_key = any (p_exams))
      and (p_subject is null or q.subject = p_subject)
    order by q.subject, q.source_key
    offset greatest(coalesce(p_offset, 0), 0)
    limit least(greatest(coalesce(p_limit, 20), 1), 250);
$$;

grant execute on function public.qbank_exam_list(text) to anon, authenticated;
grant execute on function public.qbank_exam_subjects(text[]) to anon, authenticated;
grant execute on function public.qbank_exam_questions(text[], text, int, int) to anon, authenticated;
