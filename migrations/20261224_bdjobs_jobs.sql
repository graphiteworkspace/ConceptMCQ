-- Private bank and large-vacancy company jobs from Bdjobs, read once a day (used with Bdjobs' permission,
-- given by phone on 2026-12-24). Only the post, company, vacancy, dates, the education line and a link back
-- to Bdjobs are kept. New rows are shown at once; untick "approved" to hide one (later runs keep that choice).
-- Needs 20261224_job_notices.sql and 20261224_teletalk_jobs.sql.
create or replace function public.import_bdjobs_jobs(pages integer default 20) returns integer
language plpgsql security definer set search_path = public, extensions as $$
declare
  res record;
  body jsonb;
  n integer;
  total integer := 0;
begin
  perform http_set_curlopt('CURLOPT_TIMEOUT', '30');
  for page in 1..least(greatest(pages, 1), 40) loop
    select status, content into res
      from http_get(format('https://api.bdjobs.com/jobs/api/v1/JobSearch/GetJobSearch?pg=%s', page));
    if res.status <> 200 then raise exception 'Bdjobs answered %', res.status; end if;
    body := res.content::jsonb;

    insert into job_notices (source_id, type, title, org, posts, edu, deadline, published, url, approved)
    select distinct on ((j->>'Jobid')::bigint)
           -(j->>'Jobid')::bigint,   -- negative, so it never meets a Teletalk id
           case when j->>'companyName' ~* '\mbank\M' then 'bank' else 'corp' end,
           trim(j->>'jobTitle'),
           trim(j->>'companyName'),
           case when v > 0 then v end,
           nullif(left(trim(regexp_replace(regexp_replace(coalesce(j->>'eduRec', ''), '<[^>]+>|&nbsp;', ' ', 'g'), '\s+', ' ', 'g')), 300), ''),
           (j->>'deadlineDB')::timestamptz::date,
           coalesce((j->>'publishDate')::timestamptz::date, current_date),
           'https://bdjobs.com/h/details/' || (j->>'Jobid'),
           true
      from jsonb_array_elements(coalesce(body -> 'data', '[]') || coalesce(body -> 'premiumData', '[]')) j
      cross join lateral (select nullif(left(regexp_replace(coalesce(j->>'Vacancies', ''), '\D', '', 'g'), 6), '')::integer as v) x
     where j->>'deadlineDB' is not null
       and nullif(trim(j->>'jobTitle'), '') is not null
       and nullif(trim(j->>'companyName'), '') is not null
       and (j->>'companyName' ~* '\mbank\M' or v >= 10)
    on conflict (source_id) do update
      set type = excluded.type, title = excluded.title, org = excluded.org, posts = excluded.posts,
          edu = excluded.edu, deadline = excluded.deadline, published = excluded.published, url = excluded.url;
    get diagnostics n = row_count;
    total := total + n;
    perform pg_sleep(1);
  end loop;
  return total;
end $$;

revoke all on function public.import_bdjobs_jobs(integer) from public, anon, authenticated;

-- 06:00 UTC is 12:00 in Dhaka
select cron.schedule('bdjobs-bank-and-corporate', '0 6 * * *', 'select public.import_bdjobs_jobs()');

select public.import_bdjobs_jobs() as imported;
