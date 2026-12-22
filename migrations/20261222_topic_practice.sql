-- Topic-wise practice: which topics a subject has in the current mode, and questions of chosen topics.
-- A question with no topic is listed under the key ''.

create or replace function public.qbank_topic_list(p_subjects text[], p_exam_types text[])
returns table (topic_key text, name text, path text[], total bigint)
language sql stable security definer set search_path = ''
as $$
    with counted as (
        select coalesce(l.topic_key, '') as topic_key, count(*) as total
        from public.qbank_questions q
        left join public.qbank_question_topics l on l.source_key = q.source_key
        where q.subject = any (p_subjects) and public.qbank_in_mode(q.source_key, q.exam_type, p_exam_types)
        group by 1
    )
    select c.topic_key, coalesce(t.name, ''), coalesce(p.path, '{}'), c.total
    from counted c
    left join public.qbank_topics t on t.topic_key = c.topic_key
    left join lateral (
        with recursive up as (
            select x.parent_key, 1 as depth from public.qbank_topics x where x.topic_key = c.topic_key
            union all
            select y.parent_key, up.depth + 1 from public.qbank_topics y join up on y.topic_key = up.parent_key where up.depth < 8
        )
        select array_agg(z.name order by up.depth desc) as path from up join public.qbank_topics z on z.topic_key = up.parent_key
    ) p on true;
$$;

create or replace function public.qbank_topic_sample(p_subjects text[], p_exam_types text[], p_topics text[], p_limit int default 40)
returns setof public.qbank_questions
language sql stable security invoker set search_path = ''
as $$
    select q.*
    from public.qbank_questions q
    where q.subject = any (p_subjects) and public.qbank_in_mode(q.source_key, q.exam_type, p_exam_types)
      and (exists (select 1 from public.qbank_question_topics l where l.source_key = q.source_key and l.topic_key = any (p_topics))
           or ('' = any (p_topics) and not exists (select 1 from public.qbank_question_topics l where l.source_key = q.source_key)))
    order by random()
    limit least(greatest(coalesce(p_limit, 40), 1), 200);
$$;

grant execute on function public.qbank_topic_list(text[], text[]) to anon, authenticated;
grant execute on function public.qbank_topic_sample(text[], text[], text[], int) to anon, authenticated;
