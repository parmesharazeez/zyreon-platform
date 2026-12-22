-- Run once as the database owner. Use a separate login granted zyreon_runtime.
create role zyreon_runtime nologin nobypassrls;
create schema zyreon;
revoke all on schema zyreon from public;
grant usage on schema zyreon to zyreon_runtime;
create table zyreon.records (
 id uuid primary key default gen_random_uuid(),
 organisation_id uuid not null,
 kind text not null check(kind in ('profiles','organisations','memberships','invitations','leads','diagnostic_responses','diagnostic_reports','services','proposals','projects','milestones','tasks','brand_profiles','personas','proof_items','documents','document_chunks','content_items','content_versions','approvals','comments','calendar_entries','contacts','deals','activities','meetings','messages','invoices','payments','integrations','oauth_tokens','metrics','reports','ai_runs','prompt_versions','jobs','webhook_events','notifications','consents','audit_logs','settings','ideas')),
 visibility text not null check(visibility in ('admin','staff','owner','team','buyer','link')),
 state text not null,
 title text not null check(length(title)<=500),
 body text not null default '',
 data jsonb not null default '{}' check(jsonb_typeof(data)='object'),
 amount bigint check(amount >= 0),
 due text not null default '',
 revision integer not null default 1 check(revision>0),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 deleted_at timestamptz,
 check(kind <> 'organisations' or id=organisation_id),
 check(kind not in ('oauth_tokens','leads','diagnostic_responses','ai_runs','jobs','audit_logs','webhook_events','invitations','consents','prompt_versions','services','payments') or visibility='admin'),
 check(kind not in ('invoices','proposals') or visibility in ('admin','buyer','owner')),
 check(kind <> 'memberships' or (state in ('owner','member','collaborator') and visibility='admin' and data ? 'user')),
 check(kind <> 'diagnostic_reports' or visibility='link')
);
create index records_list on zyreon.records(organisation_id,kind,created_at desc) where deleted_at is null;
create index queue on zyreon.records(kind,state,due);
create unique index one_membership on zyreon.records((data->>'user'),organisation_id) where kind='memberships' and deleted_at is null;
create unique index one_event on zyreon.records((data->>'key')) where kind in ('webhook_events','jobs','payments');
create unique index one_token on zyreon.records((data->>'hash')) where kind in ('invitations','diagnostic_reports');
create unique index one_order on zyreon.records((data->>'order')) where kind='invoices';
alter table zyreon.records enable row level security;
grant select,insert,update on zyreon.records to zyreon_runtime;
create function zyreon.is_admin() returns boolean language sql stable as $$
 select current_setting('zyreon.admin',true)='yes'
$$;
create function zyreon.member_role(org uuid) returns text language sql stable security definer set search_path=pg_catalog as $$
 select state from zyreon.records where kind='memberships' and organisation_id=org and data->>'user'=current_setting('zyreon.uid',true) and deleted_at is null
$$;
create policy read_scope on zyreon.records for select using (
 deleted_at is null and (zyreon.is_admin()
 or (kind='memberships' and data->>'user'=current_setting('zyreon.uid',true))
 or (visibility='link' and data->>'hash'=current_setting('zyreon.hash',true) and (data->>'expires')::timestamptz>now())
 or (visibility='buyer' and data->>'email'=current_setting('zyreon.email',true))
 or (visibility='team' and zyreon.member_role(organisation_id) is not null)
 or (visibility in ('buyer','owner') and zyreon.member_role(organisation_id)='owner')
 or (visibility='staff' and zyreon.member_role(organisation_id)='collaborator'))
);
create policy add_scope on zyreon.records for insert with check (
 zyreon.is_admin() or
 (visibility='team' and zyreon.member_role(organisation_id) is not null and kind in ('comments','messages','activities','contacts','documents','ideas','meetings','tasks','notifications','approvals','projects')) or
 (visibility='staff' and zyreon.member_role(organisation_id)='collaborator' and kind in ('content_items','reports','brand_profiles','content_versions')) or
 (kind in ('settings','integrations') and visibility='owner' and zyreon.member_role(organisation_id)='owner')
);
create policy update_scope on zyreon.records for update using (
 zyreon.is_admin() or
 (visibility='team' and kind in ('tasks','contacts','projects') and zyreon.member_role(organisation_id) is not null) or
 (visibility='staff' and kind in ('content_items','reports','brand_profiles') and zyreon.member_role(organisation_id)='collaborator')
) with check (zyreon.is_admin() or
 (visibility='team' and kind in ('tasks','contacts','projects') and zyreon.member_role(organisation_id) is not null) or
 (visibility='staff' and kind in ('content_items','reports','brand_profiles') and zyreon.member_role(organisation_id)='collaborator'));
-- Typed collections share one versioned envelope and one policy boundary.
create view zyreon.profiles with (security_invoker=true) as select * from zyreon.records where kind='profiles' with local check option;
create view zyreon.organisations with (security_invoker=true) as select * from zyreon.records where kind='organisations' with local check option;
create view zyreon.memberships with (security_invoker=true) as select * from zyreon.records where kind='memberships' with local check option;
create view zyreon.invitations with (security_invoker=true) as select * from zyreon.records where kind='invitations' with local check option;
create view zyreon.leads with (security_invoker=true) as select * from zyreon.records where kind='leads' with local check option;
create view zyreon.diagnostic_responses with (security_invoker=true) as select * from zyreon.records where kind='diagnostic_responses' with local check option;
create view zyreon.diagnostic_reports with (security_invoker=true) as select * from zyreon.records where kind='diagnostic_reports' with local check option;
create view zyreon.services with (security_invoker=true) as select * from zyreon.records where kind='services' with local check option;
create view zyreon.proposals with (security_invoker=true) as select * from zyreon.records where kind='proposals' with local check option;
create view zyreon.projects with (security_invoker=true) as select * from zyreon.records where kind='projects' with local check option;
create view zyreon.milestones with (security_invoker=true) as select * from zyreon.records where kind='milestones' with local check option;
create view zyreon.tasks with (security_invoker=true) as select * from zyreon.records where kind='tasks' with local check option;
create view zyreon.brand_profiles with (security_invoker=true) as select * from zyreon.records where kind='brand_profiles' with local check option;
create view zyreon.personas with (security_invoker=true) as select * from zyreon.records where kind='personas' with local check option;
create view zyreon.proof_items with (security_invoker=true) as select * from zyreon.records where kind='proof_items' with local check option;
create view zyreon.documents with (security_invoker=true) as select * from zyreon.records where kind='documents' with local check option;
create view zyreon.document_chunks with (security_invoker=true) as select * from zyreon.records where kind='document_chunks' with local check option;
create view zyreon.content_items with (security_invoker=true) as select * from zyreon.records where kind='content_items' with local check option;
create view zyreon.content_versions with (security_invoker=true) as select * from zyreon.records where kind='content_versions' with local check option;
create view zyreon.approvals with (security_invoker=true) as select * from zyreon.records where kind='approvals' with local check option;
create view zyreon.comments with (security_invoker=true) as select * from zyreon.records where kind='comments' with local check option;
create view zyreon.calendar_entries with (security_invoker=true) as select * from zyreon.records where kind='calendar_entries' with local check option;
create view zyreon.contacts with (security_invoker=true) as select * from zyreon.records where kind='contacts' with local check option;
create view zyreon.deals with (security_invoker=true) as select * from zyreon.records where kind='deals' with local check option;
create view zyreon.activities with (security_invoker=true) as select * from zyreon.records where kind='activities' with local check option;
create view zyreon.meetings with (security_invoker=true) as select * from zyreon.records where kind='meetings' with local check option;
create view zyreon.messages with (security_invoker=true) as select * from zyreon.records where kind='messages' with local check option;
create view zyreon.invoices with (security_invoker=true) as select * from zyreon.records where kind='invoices' with local check option;
create view zyreon.payments with (security_invoker=true) as select * from zyreon.records where kind='payments' with local check option;
create view zyreon.integrations with (security_invoker=true) as select * from zyreon.records where kind='integrations' with local check option;
create view zyreon.oauth_tokens with (security_invoker=true) as select * from zyreon.records where kind='oauth_tokens' with local check option;
create view zyreon.metrics with (security_invoker=true) as select * from zyreon.records where kind='metrics' with local check option;
create view zyreon.reports with (security_invoker=true) as select * from zyreon.records where kind='reports' with local check option;
create view zyreon.ai_runs with (security_invoker=true) as select * from zyreon.records where kind='ai_runs' with local check option;
create view zyreon.prompt_versions with (security_invoker=true) as select * from zyreon.records where kind='prompt_versions' with local check option;
create view zyreon.jobs with (security_invoker=true) as select * from zyreon.records where kind='jobs' with local check option;
create view zyreon.webhook_events with (security_invoker=true) as select * from zyreon.records where kind='webhook_events' with local check option;
create view zyreon.notifications with (security_invoker=true) as select * from zyreon.records where kind='notifications' with local check option;
create view zyreon.consents with (security_invoker=true) as select * from zyreon.records where kind='consents' with local check option;
create view zyreon.audit_logs with (security_invoker=true) as select * from zyreon.records where kind='audit_logs' with local check option;
create view zyreon.settings with (security_invoker=true) as select * from zyreon.records where kind='settings' with local check option;
create view zyreon.ideas with (security_invoker=true) as select * from zyreon.records where kind='ideas' with local check option;
