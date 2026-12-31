create table public.attempts (
 id uuid primary key, owner uuid not null default auth.uid() references auth.users on delete cascade,
 taken timestamptz not null default now(), score smallint not null, total smallint not null check(total between 1 and 60), subject text not null check(subject in ('SVT','Chimie','Français','Mixte')), check(score between 0 and total)
);
create index attempts_owner_time on public.attempts(owner,taken desc);
alter table public.attempts enable row level security;
revoke all on public.attempts from anon, authenticated;
grant select,insert,delete on public.attempts to authenticated;
create policy own_results on public.attempts for all to authenticated using ((select auth.uid())=owner) with check ((select auth.uid())=owner);
