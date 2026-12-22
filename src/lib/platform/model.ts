import { kinds } from "./kinds";
export type Kind = (typeof kinds)[number];
export type Role = "admin" | "owner" | "member" | "collaborator" | "buyer";
export type Actor = { uid: string; email: string; admin: boolean };
export type Row = {
  id: string;
  organisation_id: string;
  kind: Kind;
  visibility: "admin" | "staff" | "owner" | "team" | "buyer" | "link";
  state: string;
  title: string;
  body: string;
  due: string;
  amount: number | null;
  data: Record<string, string>;
  revision: number;
  created_at: string;
};
export const agency = "00000000-0000-4000-8000-000000000000";
export function row(
  org: string,
  kind: Kind,
  title: string,
  props: Partial<Row> = {},
): Row {
  return {
    id: crypto.randomUUID(),
    organisation_id: org,
    kind,
    title,
    body: "",
    visibility: "team",
    state: "open",
    due: "",
    data: {},
    revision: 1,
    created_at: new Date().toISOString(),
    amount: null,
    ...props,
  };
}
export class Fault extends Error {}
export function check(
  ok: unknown,
  message = "You don’t have access to this action.",
): asserts ok {
  if (!ok) throw new Fault(message);
}
export function roleFor(rows: Row[], actor: Actor, org: string): Role {
  if (actor.admin) return "admin";
  const membership = rows.find(
    (r) =>
      r.organisation_id === org &&
      r.kind === "memberships" &&
      r.data.user === actor.uid,
  );
  return (membership?.state as Role) || "buyer";
}
export function visible(rows: Row[], actor: Actor) {
  return rows.filter((r) => {
    if (actor.admin) return true;
    const role = roleFor(rows, actor, r.organisation_id);
    if (r.kind === "memberships") return r.data.user === actor.uid;
    if (r.visibility === "buyer")
      return r.data.email === actor.email || role === "owner";
    if (r.visibility === "owner") return role === "owner";
    if (r.visibility === "staff") return role === "collaborator";
    return r.visibility === "team" && role !== "buyer";
  });
}
