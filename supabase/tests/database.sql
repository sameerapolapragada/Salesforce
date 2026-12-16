-- Database assertions for a disposable local database.
-- Run only after `npm run db:reset:local`.
-- These statements were not executed in the implementation environment because Docker was unavailable.

-- Published posts are the only publicly readable articles.
set role anon;
select status from public.blog_posts;
-- Expect zero rows while only local drafts exist.

select count(*) from public.contacts;
-- Expect permission denied.

reset role;
