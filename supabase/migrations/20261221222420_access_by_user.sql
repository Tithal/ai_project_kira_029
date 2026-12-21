alter table public.campaigns enable row level security;
alter table public.campaign_members enable row level security;
alter table public.characters enable row level security;
alter table public.sessions enable row level security;

create or replace function public.is_campaign_member(p_campaign_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.campaign_members cm
    where cm.campaign_id = p_campaign_id
      and cm.user_id = auth.uid()
  );
$$;

create or replace function public.is_campaign_gm(p_campaign_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.campaigns c
    where c.id = p_campaign_id
      and c.gm_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaign_members cm
    where cm.campaign_id = p_campaign_id
      and cm.user_id = auth.uid()
      and cm.role = 'gm'
  );
$$;

drop policy if exists "Campaign read by member owner or public" on public.campaigns;
create policy "Campaign read by member owner or public"
on public.campaigns
for select
to authenticated
using (
  is_public = true
  or gm_id = auth.uid()
  or public.is_campaign_member(id)
);

drop policy if exists "Authenticated owner creates campaign" on public.campaigns;
create policy "Authenticated owner creates campaign"
on public.campaigns
for insert
to authenticated
with check (gm_id = auth.uid());

drop policy if exists "Owner deletes campaign" on public.campaigns;
create policy "Owner deletes campaign"
on public.campaigns
for delete
to authenticated
using (gm_id = auth.uid());

drop policy if exists "Members read same campaign" on public.campaign_members;
create policy "Members read same campaign"
on public.campaign_members
for select
to authenticated
using (public.is_campaign_gm(campaign_id) or user_id = auth.uid());

drop policy if exists "Owner or GM adds campaign member" on public.campaign_members;
create policy "Owner or GM adds campaign member"
on public.campaign_members
for insert
to authenticated
with check (public.is_campaign_gm(campaign_id));

drop policy if exists "Character owner or campaign GM reads character" on public.characters;
create policy "Character owner or campaign GM reads character"
on public.characters
for select
to authenticated
using (
  user_id = auth.uid()
  or player_id = auth.uid()
  or public.is_campaign_gm(campaign_id)
);

drop policy if exists "Authenticated user creates own character" on public.characters;
create policy "Authenticated user creates own character"
on public.characters
for insert
to authenticated
with check (
  user_id = auth.uid()
  or player_id = auth.uid()
);

drop policy if exists "Campaign member or GM reads session" on public.sessions;
create policy "Campaign member or GM reads session"
on public.sessions
for select
to authenticated
using (
  public.is_campaign_member(campaign_id)
  or public.is_campaign_gm(campaign_id)
);

drop policy if exists "Campaign GM creates session" on public.sessions;
create policy "Campaign GM creates session"
on public.sessions
for insert
to authenticated
with check (public.is_campaign_gm(campaign_id));

create or replace function public.is_campaign_member(target_campaign_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.campaign_members cm
    where cm.campaign_id = target_campaign_id
      and cm.user_id = auth.uid()
  );
$$;