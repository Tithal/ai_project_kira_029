alter table public.campaigns enable row level security;
alter table public.campaign_members enable row level security;
alter table public.characters enable row level security;
alter table public.sessions enable row level security;

drop policy if exists "Campaign read by member owner or public" on public.campaigns;
create policy "Campaign read by member owner or public"
on public.campaigns
for select
to anon, authenticated
using (
  is_public = true
  or owner_id = auth.uid()
  or exists (
    select 1
    from public.campaign_members
    where campaign_members.campaign_id = campaigns.id
      and campaign_members.profile_id = auth.uid()
  )
);

drop policy if exists "Authenticated owner creates campaign" on public.campaigns;
create policy "Authenticated owner creates campaign"
on public.campaigns
for insert
to authenticated
with check (owner_id = auth.uid());

drop policy if exists "Owner deletes campaign" on public.campaigns;
create policy "Owner deletes campaign"
on public.campaigns
for delete
to authenticated
using (owner_id = auth.uid());

drop policy if exists "Members read same campaign" on public.campaign_members;
create policy "Members read same campaign"
on public.campaign_members
for select
to authenticated
using (
  exists (
    select 1
    from public.campaign_members as viewer
    where viewer.campaign_id = campaign_members.campaign_id
      and viewer.profile_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaigns
    where campaigns.id = campaign_members.campaign_id
      and campaigns.owner_id = auth.uid()
  )
);

drop policy if exists "Owner or GM adds campaign member" on public.campaign_members;
create policy "Owner or GM adds campaign member"
on public.campaign_members
for insert
to authenticated
with check (
  exists (
    select 1
    from public.campaigns
    where campaigns.id = campaign_members.campaign_id
      and campaigns.owner_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaign_members as gm
    where gm.campaign_id = campaign_members.campaign_id
      and gm.profile_id = auth.uid()
      and gm.role = 'gm'
  )
);

drop policy if exists "Character owner or campaign GM reads character" on public.characters;
create policy "Character owner or campaign GM reads character"
on public.characters
for select
to authenticated
using (
  profile_id = auth.uid()
  or exists (
    select 1
    from public.campaigns
    where campaigns.id = characters.campaign_id
      and campaigns.owner_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaign_members
    where campaign_members.campaign_id = characters.campaign_id
      and campaign_members.profile_id = auth.uid()
      and campaign_members.role = 'gm'
  )
);

drop policy if exists "Authenticated user creates own character" on public.characters;
create policy "Authenticated user creates own character"
on public.characters
for insert
to authenticated
with check (profile_id = auth.uid());

drop policy if exists "Campaign member or GM reads session" on public.sessions;
create policy "Campaign member or GM reads session"
on public.sessions
for select
to authenticated
using (
  exists (
    select 1
    from public.campaign_members
    where campaign_members.campaign_id = sessions.campaign_id
      and campaign_members.profile_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaigns
    where campaigns.id = sessions.campaign_id
      and campaigns.owner_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaign_members
    where campaign_members.campaign_id = sessions.campaign_id
      and campaign_members.profile_id = auth.uid()
      and campaign_members.role = 'gm'
  )
);

drop policy if exists "Campaign GM creates session" on public.sessions;
create policy "Campaign GM creates session"
on public.sessions
for insert
to authenticated
with check (
  exists (
    select 1
    from public.campaigns
    where campaigns.id = sessions.campaign_id
      and campaigns.owner_id = auth.uid()
  )
  or exists (
    select 1
    from public.campaign_members
    where campaign_members.campaign_id = sessions.campaign_id
      and campaign_members.profile_id = auth.uid()
      and campaign_members.role = 'gm'
  )
);
