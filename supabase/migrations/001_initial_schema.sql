-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------------
-- Updated-at trigger function
-- ---------------------------------------------------------------------------
create or replace function handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------
create table profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  display_name  text,
  company_name  text,
  created_at    timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function handle_new_profile()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into profiles (id)
  values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_profile();

alter table profiles enable row level security;

create policy "Users can view own profile"
  on profiles for select
  using (id = auth.uid());

create policy "Users can update own profile"
  on profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

-- ---------------------------------------------------------------------------
-- Proposals
-- ---------------------------------------------------------------------------
create table proposals (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  title           text not null,
  client_name     text not null,
  client_company  text,
  client_email    text,
  status          text not null default 'draft'
                  check (status in ('draft', 'generating', 'completed')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index idx_proposals_user_id on proposals(user_id);
create index idx_proposals_created_at on proposals(created_at desc);

create trigger on_proposal_updated
  before update on proposals
  for each row execute function handle_updated_at();

alter table proposals enable row level security;

create policy "Users can view own proposals"
  on proposals for select
  using (user_id = auth.uid());

create policy "Users can create own proposals"
  on proposals for insert
  with check (user_id = auth.uid());

create policy "Users can update own proposals"
  on proposals for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can delete own proposals"
  on proposals for delete
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Proposal sections
-- ---------------------------------------------------------------------------
create table proposal_sections (
  id            uuid primary key default uuid_generate_v4(),
  proposal_id   uuid not null references proposals(id) on delete cascade,
  section_type  text not null,
  title         text not null,
  content       text not null default '',
  sort_order    int not null,
  ai_generated  boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique(proposal_id, section_type)
);

create index idx_proposal_sections_proposal_id on proposal_sections(proposal_id);
create index idx_proposal_sections_sort on proposal_sections(proposal_id, sort_order);

create trigger on_proposal_section_updated
  before update on proposal_sections
  for each row execute function handle_updated_at();

alter table proposal_sections enable row level security;

create policy "Users can view own proposal sections"
  on proposal_sections for select
  using (
    exists (
      select 1 from proposals
      where proposals.id = proposal_sections.proposal_id
        and proposals.user_id = auth.uid()
    )
  );

create policy "Users can create own proposal sections"
  on proposal_sections for insert
  with check (
    exists (
      select 1 from proposals
      where proposals.id = proposal_sections.proposal_id
        and proposals.user_id = auth.uid()
    )
  );

create policy "Users can update own proposal sections"
  on proposal_sections for update
  using (
    exists (
      select 1 from proposals
      where proposals.id = proposal_sections.proposal_id
        and proposals.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from proposals
      where proposals.id = proposal_sections.proposal_id
        and proposals.user_id = auth.uid()
    )
  );

create policy "Users can delete own proposal sections"
  on proposal_sections for delete
  using (
    exists (
      select 1 from proposals
      where proposals.id = proposal_sections.proposal_id
        and proposals.user_id = auth.uid()
    )
  );
