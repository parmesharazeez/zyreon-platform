alter function zyreon.is_admin() set search_path=pg_catalog;
revoke execute on function zyreon.is_admin(),zyreon.member_role(uuid),zyreon.accepted(uuid,text,bigint) from public;
grant execute on function zyreon.is_admin(),zyreon.member_role(uuid),zyreon.accepted(uuid,text,bigint) to zyreon_runtime;

-- Keep a single minute bucket per hashed subject across serverless workers.
create table zyreon.request_limits (
 subject text primary key check(length(subject)=64),
 minute bigint not null,
 hits integer not null check(hits>0)
);
alter table zyreon.request_limits enable row level security;
grant select,insert,update on zyreon.request_limits to zyreon_runtime;
create policy runtime_limits on zyreon.request_limits to zyreon_runtime
 using (true) with check (true);

create unique index one_review_slot on zyreon.records(due)
 where kind='meetings' and visibility='admin' and state in ('available','booked') and deleted_at is null;
create unique index one_review_per_lead on zyreon.records((data->>'lead'))
 where kind='meetings' and state='booked' and visibility='admin' and deleted_at is null;
create index agency_inbox on zyreon.records(kind,created_at desc) where visibility='admin' and deleted_at is null;

-- Buyer activation is limited to a verified identity and a captured order.
create function zyreon.activate_paid(invoice uuid) returns boolean
language plpgsql security definer set search_path=pg_catalog as $$
declare org uuid;
 actor text:=current_setting('zyreon.uid',true);
 email text:=current_setting('zyreon.email',true);
begin
 if nullif(actor,'') is null or nullif(email,'') is null then return false; end if;
 select i.organisation_id into org from zyreon.records i where
 i.id=invoice and i.kind='invoices' and i.state='paid' and i.visibility='buyer'
 and i.data->>'email'=email and i.deleted_at is null
 and exists(select 1 from zyreon.records p where p.kind='payments' and p.state='captured'
 and p.amount=i.amount and p.organisation_id=i.organisation_id and p.data->>'invoice'=i.id::text)
 for update;
 if not found then return false; end if;
 perform pg_advisory_xact_lock(hashtext(org::text));
 if exists(select 1 from zyreon.records where organisation_id=org and kind='memberships'
 and (data->>'user'=actor or data->>'revokedUser'=actor or (state='owner' and not data ? 'revokedUser'))) then return false; end if;
 insert into zyreon.records(organisation_id,kind,visibility,title,state,data) values
 (org,'memberships','admin',email,'owner',jsonb_build_object('user',actor)),
 (org,'audit_logs','admin','Paid workspace activated','open',jsonb_build_object('actor',actor,'target',invoice));
 return true;
exception when unique_violation then return false;
end $$;
revoke all on function zyreon.activate_paid(uuid) from public;
grant execute on function zyreon.activate_paid(uuid) to zyreon_runtime;
create policy privacy_request on zyreon.records for insert to zyreon_runtime with check(
 kind='settings' and visibility='admin' and state='requested' and
 data->>'user'=(select current_setting('zyreon.uid',true)) and
 data->>'email'=(select current_setting('zyreon.email',true)) and
 zyreon.member_role(organisation_id) is not null
);
