-- Only the named recipient may claim an invitation. Serialize claims on the row.
create function zyreon.claim_invite(digest text) returns boolean
language plpgsql security definer set search_path=pg_catalog as $$
declare item zyreon.records%rowtype;
  email text := current_setting('zyreon.email',true);
  actor text := current_setting('zyreon.uid',true);
begin
  if nullif(actor,'') is null or nullif(email,'') is null then return false; end if;
  select * into item from zyreon.records where kind='invitations' and state='pending'
    and deleted_at is null and data->>'hash'=digest and data->>'email'=email
    and (data->>'expires')::timestamptz > now() for update;
  if not found then return false; end if;
  insert into zyreon.records (organisation_id,kind,title,visibility,state,data)
    values (item.organisation_id,'memberships',email,'admin',item.data->>'role',jsonb_build_object('user',actor)),
           (item.organisation_id,'audit_logs','Invitation redeemed','admin','open',jsonb_build_object('actor',actor,'target',item.id));
  update zyreon.records set state='used',revision=revision+1,updated_at=now() where id=item.id;
  return true;
exception when unique_violation then return false;
end $$;
revoke all on function zyreon.claim_invite(text) from public;
grant execute on function zyreon.claim_invite(text) to zyreon_runtime;

create policy client_decisions on zyreon.records for update using (
 (kind in ('content_items','reports','brand_profiles') and visibility='team' and state='client_review' and zyreon.member_role(organisation_id) in ('owner','member'))
 or (kind='proposals' and state='client_review' and visibility='buyer' and data->>'email'=current_setting('zyreon.email',true))
) with check (
 (kind in ('content_items','reports','brand_profiles') and visibility='team' and state in ('approved','changes_requested') and zyreon.member_role(organisation_id) in ('owner','member'))
 or (kind='proposals' and state='accepted' and visibility='buyer' and data->>'email'=current_setting('zyreon.email',true))
);
create function zyreon.accepted(org uuid,proposal text,expected bigint) returns boolean language sql stable security definer set search_path=pg_catalog as $$
 select exists(select 1 from zyreon.records p where p.kind='proposals' and p.id::text=proposal and p.organisation_id=org
 and p.data->>'email'=current_setting('zyreon.email',true) and p.state='accepted' and p.deleted_at is null
 and p.amount+round(p.amount*(p.data->>'tax')::numeric/10000)=expected)
$$;
create unique index invoice_per_proposal on zyreon.records ((data->>'proposal')) where kind='invoices';
create policy scoped_effects on zyreon.records for insert with check (
 (kind='invoices' and state='unpaid' and visibility='buyer' and data->>'email'=current_setting('zyreon.email',true)
  and zyreon.accepted(organisation_id,data->>'proposal',amount))
 or (kind='audit_logs' and data->>'actor'=current_setting('zyreon.uid',true) and
   (zyreon.member_role(organisation_id) is not null or exists (
    select 1 from zyreon.proposals p where p.organisation_id=records.organisation_id and p.data->>'email'=current_setting('zyreon.email',true))))
 or (kind='invitations' and data->>'role'='member' and zyreon.member_role(organisation_id)='owner')
 or (kind='comments' and visibility='staff' and zyreon.member_role(organisation_id)='collaborator')
 or (kind in ('personas','proof_items','milestones') and visibility='team' and zyreon.member_role(organisation_id) is not null)
);
create policy milestone_check on zyreon.records for update using (
 kind='milestones' and visibility='team' and zyreon.member_role(organisation_id) is not null
) with check (kind='milestones' and visibility='team' and zyreon.member_role(organisation_id) is not null);
grant select on zyreon.proposals to zyreon_runtime;
