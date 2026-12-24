-- Government jobs from Alljobs by Teletalk, read once a day. One request brings the whole list.
-- Only the post, organisation, vacancy, dates and a link back to Teletalk are kept.
-- New rows are shown at once; untick "approved" to hide one (later runs leave that choice alone).
create extension if not exists http with schema extensions;
create extension if not exists pg_cron;

alter table public.job_notices add column if not exists source_id bigint unique;

create or replace function public.import_teletalk_jobs() returns integer
language plpgsql security definer set search_path = public, extensions as $$
declare
  res record;
  n integer;
begin
  perform http_set_curlopt('CURLOPT_TIMEOUT', '60');
  select status, content into res
    from http_get('https://alljobs.teletalk.com.bd/api/v1/govt-jobs/list?skipLimit=YES');
  if res.status <> 200 then raise exception 'Teletalk answered %', res.status; end if;

  insert into job_notices (source_id, type, title, org, short, posts, deadline, published, url, approved)
  select (j->>'id')::bigint,
         case when o->>'name' ~* '\mbank\M' then 'bank' else 'gov' end,
         coalesce(nullif(trim(j->>'job_title_bn'), ''), trim(j->>'job_title')),
         coalesce(nullif(trim(o->>'name_bn'), ''), trim(o->>'name')),
         left(nullif(trim(o->>'short_name'), ''), 5),
         nullif(left(regexp_replace(coalesce(j->>'vacancy', ''), '\D', '', 'g'), 6), '')::integer,
         ((j->>'deadline_date')::timestamptz at time zone 'Asia/Dhaka')::date,
         coalesce(((j->>'published_date')::timestamptz at time zone 'Asia/Dhaka')::date, current_date),
         format('https://alljobs.teletalk.com.bd/jobs/government/%s?jobId=%s', (j->>'organization_id')::bigint, (j->>'id')::bigint),
         true
    from jsonb_array_elements(res.content::jsonb -> 'govtJobs') j
    cross join lateral (select j -> 'job_utilities_govtorganization' as o) x
   where j->>'deadline_date' is not null
     and coalesce(nullif(trim(j->>'job_title_bn'), ''), nullif(trim(j->>'job_title'), '')) is not null
     and coalesce(nullif(trim(o->>'name_bn'), ''), nullif(trim(o->>'name'), '')) is not null
     and coalesce(nullif(left(regexp_replace(coalesce(j->>'vacancy', ''), '\D', '', 'g'), 6), '')::integer, 1) > 0
  on conflict (source_id) do update
    set type = excluded.type, title = excluded.title, org = excluded.org, short = excluded.short,
        posts = excluded.posts, deadline = excluded.deadline, published = excluded.published, url = excluded.url;
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.import_teletalk_jobs() from public, anon, authenticated;

-- 05:30 UTC is 11:30 in Dhaka
select cron.schedule('teletalk-govt-jobs', '30 5 * * *', 'select public.import_teletalk_jobs()');

select public.import_teletalk_jobs() as imported;
