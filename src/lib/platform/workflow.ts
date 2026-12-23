import { z } from "zod";
import { Actor, agency, check, Kind, roleFor, Row, row } from "./model";
import { context } from "./prompts";
import { kinds } from "./kinds";
export const channels = [
  "LinkedIn",
  "Instagram",
  "Carousel",
  "Reel",
  "Newsletter",
  "Blog",
  "Landing page",
  "Outreach",
];
export const phases = ["Listen", "Clarify", "Create", "Transform"];
export const stages = ["New", "Discovery", "Proposal", "Won", "Closed"];
export const connections = [
  "Google sign-in",
  "Calendar",
  "Drive",
  "Resend",
  "Gmail drafts",
  "Razorpay",
  "LinkedIn",
  "Instagram",
  "WhatsApp",
  "GA4",
  "Search Console",
  "Lead webhook",
  "Outgoing webhook",
];
export const drafts: Kind[] = [
  "brand_profiles",
  "content_items",
  "reports",
  "proposals",
];
export const action = z
  .object({
    op: z.enum([
      "add",
      "slot",
      "withdraw",
      "revoke",
      "explain",
      "release_explanation",
      "privacy",
      "policy",
      "activate",
      "resolve",
      "edit",
      "stage",
      "followup",
      "release",
      "approve",
      "change",
      "schedule",
      "run",
      "retry",
      "archive",
      "comment",
      "accept",
      "paid",
      "complete",
      "connect",
      "invite",
      "generate",
      "refund",
      "order",
    ]),
    org: z.uuid(),
    kind: z.enum(kinds).optional(),
    id: z.uuid().optional(),
    revision: z.number().int().positive().optional(),
    title: z.string().trim().max(300).optional(),
    body: z.string().trim().max(20000).optional(),
    due: z.string().max(40).optional(),
    state: z.string().max(60).optional(),
    email: z.email().max(254).toLowerCase().optional(),
    amount: z.number().int().positive().max(1e11).optional(),
    tax: z.number().int().min(0).max(10000).optional(),
    channel: z.string().max(60).optional(),
    leadId: z.uuid().optional(),
    reference: z.uuid().optional(),
    task: z
      .enum(["repurpose", "meeting", "research", "outreach", "planner"])
      .optional(),
    file: z.string().max(700000).optional(),
    source: z
      .url({ protocol: /^https$/ })
      .max(1500)
      .optional(),
    previous: z.number().nonnegative().finite().optional(),
    current: z.number().nonnegative().finite().optional(),
  })
  .strict();
export type Action = z.infer<typeof action>;
export function review(text: string, channel: string, banned = "") {
  const issues: string[] = [];
  if (/\d/.test(text)) issues.push("Check numbers against the proof bank.");
  if (/guarantee|always|never fails/i.test(text))
    issues.push("Check absolute claims.");
  if (text.length > ({ LinkedIn: 3000, Instagram: 2200 }[channel] ?? 12000))
    issues.push("Over the editorial length limit.");
  for (const phrase of banned
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean))
    if (text.toLowerCase().includes(phrase.toLowerCase()))
      issues.push("Restricted phrase: " + phrase);
  return issues;
}
export function transition(
  input: Row[],
  actor: Actor,
  a: Action,
  internal: {
    demo?: boolean;
    inviteHash?: string;
    payment?: string;
    order?: string;
    generated?: string;
    mock?: boolean;
  } = {},
) {
  const {
    org,
    op,
    title = "",
    body = "",
    due = "",
    state = "",
    channel = "",
    email = "",
  } = a;
  const rows = input.filter((r) => r.organisation_id === org);
  const role = roleFor(rows, actor, org),
    admin = actor.admin,
    owner = role === "owner",
    staff = admin || role === "collaborator",
    member = owner || role === "member";
  const out: Row[] = [];
  const add = (kind: Kind, name: string, props: Partial<Row> = {}) => {
    const r = row(org, kind, name, props);
    out.push(r);
    return r;
  };
  const change = (r: Row, p: Partial<Row>) => {
    out.push({ ...r, ...p, revision: r.revision + 1 });
  };
  const target = rows.find((r) => r.id === a.id);
  const brand = rows.find(
    (r) => r.kind === "brand_profiles" && r.state !== "archived",
  );
  const briefApproved = brand?.state === "approved";
  if (op === "slot") {
    check(
      admin &&
        org === agency &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:(00|30)$/.test(due) &&
        Date.parse(due + "+05:30") > Date.now(),
      "Choose a future half-hour slot in IST.",
    );
    check(
      !rows.some(
        (r) =>
          r.kind === "meetings" && r.due === due && r.state !== "withdrawn",
      ),
      "This slot already exists.",
    );
    add("meetings", "Diagnostic review", {
      state: "available",
      due,
      visibility: "admin",
    });
  } else if (op === "privacy") {
    check(member || role === "collaborator");
    check(
      [
        "Access request",
        "Correction request",
        "Erasure request",
        "Withdraw consent",
      ].includes(title),
    );
    add("settings", title, {
      visibility: "admin",
      state: "requested",
      body,
      data: { user: actor.uid, email: actor.email },
    });
  } else if (op === "policy") {
    check(
      admin && org === agency && a.amount && a.amount <= 3650,
      "Choose between 1 and 3650 days.",
    );
    add("settings", "Lead retention", {
      visibility: "admin",
      state: "active",
      data: { days: String(a.amount) },
    });
  } else if (op === "add" || op === "generate") {
    const k = a.kind;
    check(k && title, "Add a title.");
    if (k === "organisations") {
      check(admin && org !== agency && !rows.length);
      add(k, title, { id: org, state: "active" });
      add("projects", "Project stage", { state: "Listen" });
    } else if (k === "leads" || k === "services" || k === "prompt_versions") {
      check(admin && org === agency);
      if (k === "leads") check(email, "Add a valid email.");
      add(k, title, {
        body,
        data: { email },
        state: k === "leads" ? "New" : "active",
        visibility: "admin",
        amount: a.amount ?? null,
      });
    } else {
      check(org !== agency && role !== "buyer");
      if (drafts.includes(k)) {
        check(staff && (k !== "proposals" || admin));
        if (k === "brand_profiles")
          check(!brand, "Edit the existing brief or archive it first.");
        if (k === "content_items")
          check(briefApproved, "Approve the brand brief before drafting.");
        if (k === "proposals")
          check(email && a.amount, "Enter a buyer and a positive price.");
        if (a.task) context(rows, a);
        const data = {
          task: a.task || "",
          reference: a.reference || "",
          channel,
          email,
          tax: String(a.tax ?? 0),
          currency: "INR",
          author: actor.uid,
          mode:
            internal.generated && (internal.demo || internal.mock)
              ? "Mock draft"
              : "",
        };
        let text = internal.generated || body;
        if (k === "reports" && a.task !== "meeting") {
          const sources = rows.filter((r) => r.kind === "metrics").slice(0, 8);
          if (sources.length)
            text +=
              "\n\nSources\n" +
              sources
                .map((r) => [r.due, r.title, r.body, r.data.source].join(" · "))
                .join("\n");
        }
        check(text, "Write the draft first.");
        const draft = add(k, title, {
          state: "admin_review",
          visibility: k === "proposals" ? "admin" : "staff",
          body: text,
          data,
          amount: a.amount ?? null,
        });
        if (k === "proposals" && a.leadId) {
          const lead = input.find(
            (r) =>
              r.id === a.leadId &&
              r.kind === "leads" &&
              r.organisation_id === agency,
          );
          check(
            admin && lead && lead.data.email === email,
            "The proposal email must match this lead.",
          );
          add("deals", title, {
            visibility: "admin",
            state: "Proposal",
            data: { lead: lead.id, proposal: draft.id },
          });
          if (!["Won", "Closed"].includes(lead.state))
            change(lead, { state: "Proposal" });
        }
      } else if (k === "metrics") {
        check(
          admin &&
            a.source &&
            due &&
            a.previous !== undefined &&
            a.current !== undefined,
          "Record a source, date and both values.",
        );
        add(k, title, {
          visibility: "staff",
          body:
            a.previous +
            " → " +
            a.current +
            " (" +
            (a.current - a.previous) +
            " change)",
          due,
          data: { source: a.source },
        });
      } else if (k === "documents") {
        check(
          a.file &&
            /^data:(application\/pdf;base64,JVBERi0|image\/png;base64,iVBORw0KGgo|image\/jpeg;base64,\/9j\/)[a-zA-Z0-9+/=]+$/.test(
              a.file,
            ),
          "Choose a PDF, JPEG or PNG under 500 KB.",
        );
        add(k, title, { data: { file: a.file } });
      } else if (k === "settings") {
        check(owner || admin);
        add(k, title, { body, visibility: "owner" });
      } else {
        check(
          [
            "messages",
            "meetings",
            "tasks",
            "ideas",
            "contacts",
            "activities",
            "proof_items",
            "personas",
            "milestones",
          ].includes(k),
        );
        if (k === "meetings") check(due, "Add a meeting time.");
        if (k === "contacts") check(email, "Enter the contact email.");
        add(k, title, {
          body,
          due,
          state: k === "contacts" ? "New" : "open",
          data: { email, source: a.source || "", author: actor.email },
        });
      }
    }
  } else if (op === "connect") {
    check(
      (owner || admin) &&
        connections.includes(title) &&
        ["connected", "offline", "failed"].includes(state),
    );
    add("integrations", title, {
      state,
      body: "Mock connection",
      visibility: "owner",
    });
  } else if (op === "invite") {
    check(
      (admin || owner) &&
        org !== agency &&
        email &&
        internal.inviteHash &&
        ["owner", "member", "collaborator"].includes(state),
    );
    check(admin || state === "member");
    check(rows.some((r) => r.kind === "organisations"));
    add("invitations", email, {
      state: "pending",
      visibility: "admin",
      data: {
        email,
        role: state,
        hash: internal.inviteHash,
        expires: new Date(Date.now() + 7 * 86400000).toISOString(),
      },
    });
  } else {
    check(
      target && target.revision === a.revision,
      "This item changed. Refresh and try again.",
    );
    const t = target,
      isDraft = drafts.includes(t.kind);
    if (op === "explain" || op === "release_explanation") {
      check(admin && org === agency && t.kind === "leads" && t.data.bottleneck);
      const text = op === "explain" ? internal.generated : body;
      check(
        text && text.length <= 6000,
        "Review the explanation before sharing.",
      );
      change(t, {
        data: {
          ...t.data,
          explanation: text,
          explanationStatus: op === "explain" ? "Draft" : "Shared",
          explanationMode: internal.mock || internal.demo ? "Mock" : "Reviewed",
        },
      });
    } else if (op === "withdraw") {
      check(
        admin &&
          org === agency &&
          t.kind === "meetings" &&
          t.state === "available",
      );
      change(t, { state: "withdrawn" });
    } else if (op === "resolve") {
      check(
        admin && t.kind === "settings" && t.state === "requested" && body,
        "Record how the request was handled.",
      );
      change(t, { state: "resolved", data: { ...t.data, resolution: body } });
    } else if (op === "revoke") {
      check(
        admin &&
          ((t.kind === "invitations" && t.state === "pending") ||
            (t.kind === "memberships" && !t.data.revokedUser)),
      );
      if (t.kind === "invitations") change(t, { state: "revoked" });
      else {
        change(t, {
          data: {
            ...t.data,
            user: "inactive:" + t.id,
            revokedUser: t.data.user,
          },
        });
        for (const related of rows.filter((v) => v.data.email === t.title)) {
          if (related.kind === "invitations" && related.state === "pending")
            change(related, { state: "revoked" });
          if (related.visibility === "buyer")
            change(related, { visibility: "owner" });
        }
      }
    } else if (op === "followup") {
      check(
        (t.kind === "leads" && admin) ||
          (t.kind === "contacts" && role !== "buyer"),
      );
      check(
        !due || z.iso.date().safeParse(due).success,
        "Choose a valid follow-up date.",
      );
      change(t, { due });
    } else if (op === "stage") {
      const choices =
        t.kind === "leads" && admin
          ? stages
          : t.kind === "contacts" && role !== "buyer"
            ? stages
            : t.kind === "projects" && staff
              ? phases
              : [];
      check(choices.includes(state));
      change(t, { state });
    } else if (op === "complete") {
      check(["tasks", "milestones"].includes(t.kind) && role !== "buyer");
      change(t, { state: t.state === "done" ? "open" : "done" });
    } else if (op === "edit") {
      check(
        staff &&
          isDraft &&
          body &&
          !["archived", "published", "accepted"].includes(t.state) &&
          (admin || t.visibility === "staff"),
      );
      if (t.kind === "content_items") check(briefApproved);
      add("content_versions", t.title, {
        body: t.body,
        visibility: t.kind === "proposals" ? "admin" : "staff",
        data: { parent: t.id, version: String(t.revision) },
      });
      change(t, {
        body,
        state: "admin_review",
        visibility: t.kind === "proposals" ? "admin" : "staff",
        due: "",
      });
      for (const j of rows.filter(
        (r) =>
          r.kind === "jobs" && r.data.parent === t.id && r.state === "queued",
      ))
        change(j, { state: "cancelled" });
    } else if (op === "release") {
      check(
        admin &&
          isDraft &&
          ["admin_review", "changes_requested"].includes(t.state),
      );
      if (t.kind === "content_items") check(briefApproved);
      change(t, {
        state: "client_review",
        visibility: t.kind === "proposals" ? "buyer" : "team",
        data: {
          ...t.data,
          previous:
            rows.find((r) => r.kind === "approvals" && r.data.parent === t.id)
              ?.body || "",
        },
      });
      if (t.kind !== "proposals")
        add("notifications", "Review requested · " + t.title);
    } else if (op === "comment") {
      check(isDraft && body && t.kind !== "proposals" && role !== "buyer");
      add("comments", title || "Comment", {
        body,
        visibility: t.visibility === "staff" ? "staff" : "team",
        data: {
          parent: t.id,
          author: actor.email,
          version: String(t.revision),
        },
      });
    } else if (op === "approve" || op === "change") {
      check(
        isDraft &&
          t.kind !== "proposals" &&
          t.state === "client_review" &&
          member,
      );
      if (t.kind === "content_items") check(briefApproved);
      if (op === "change") check(body, "Tell us what to change.");
      const next = op === "approve" ? "approved" : "changes_requested";
      add("approvals", t.title, {
        body: t.body,
        state: next,
        data: { parent: t.id, version: String(t.revision), by: actor.email },
      });
      if (body)
        add("comments", "Feedback", {
          body,
          data: { parent: t.id, author: actor.email },
        });
      change(t, { state: next });
      add("notifications", t.title + " · " + next.replaceAll("_", " "));
    } else if (op === "schedule") {
      check(
        admin &&
          t.kind === "content_items" &&
          briefApproved &&
          ["approved", "scheduled"].includes(t.state) &&
          /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}\+05:30$/.test(due) &&
          Number.isFinite(Date.parse(due)),
        "Choose approved work and a valid date.",
      );
      change(t, { state: "scheduled", due });
      for (const j of rows.filter(
        (r) =>
          r.kind === "jobs" && r.data.parent === t.id && r.state === "queued",
      ))
        change(j, { state: "cancelled" });
      add("jobs", "Mock publish · " + t.title, {
        due,
        visibility: "admin",
        state: "queued",
        data: { parent: t.id, key: t.id + "-" + (t.revision + 1) },
      });
    } else if (op === "retry") {
      check(admin && t.kind === "jobs" && t.state === "failed");
      change(t, {
        state: "queued",
        body: "",
        data: { ...t.data, retries: "0" },
      });
    } else if (op === "run") {
      check(
        admin &&
          t.kind === "jobs" &&
          t.state === "queued" &&
          Date.parse(t.due) <= Date.now() &&
          briefApproved,
        "Only due posts with an approved brief can run.",
      );
      const content = rows.find(
        (r) =>
          r.id === t.data.parent &&
          r.state === "scheduled" &&
          r.kind === "content_items",
      );
      check(content && t.data.key === content.id + "-" + content.revision);
      change(content, {
        state: "published",
        data: { ...content.data, mode: "Mock" },
      });
      change(t, { state: "done" });
    } else if (op === "archive") {
      check(isDraft && admin && !["accepted", "scheduled"].includes(t.state));
      change(t, { state: "archived" });
    } else if (op === "accept") {
      check(
        t.kind === "proposals" &&
          t.state === "client_review" &&
          actor.email === t.data.email &&
          t.amount,
      );
      change(t, { state: "accepted" });
      add("invoices", t.title, {
        visibility: "buyer",
        state: "unpaid",
        amount: t.amount + Math.round((t.amount * Number(t.data.tax)) / 10000),
        data: {
          email: t.data.email,
          currency: "INR",
          proposal: t.id,
          tax: t.data.tax,
        },
      });
    } else if (op === "order") {
      check(
        admin &&
          t.kind === "invoices" &&
          t.state === "unpaid" &&
          internal.order &&
          !t.data.order,
      );
      change(t, { data: { ...t.data, order: internal.order } });
    } else if (op === "activate") {
      check(
        internal.demo &&
          role === "buyer" &&
          t.kind === "invoices" &&
          t.state === "paid" &&
          t.data.email === actor.email,
      );
      check(
        !rows.some(
          (r) =>
            r.kind === "memberships" &&
            r.state === "owner" &&
            !r.data.revokedUser,
        ),
        "This workspace already has an owner. Request an invitation.",
      );
      add("memberships", actor.email, {
        visibility: "admin",
        state: "owner",
        data: { user: actor.uid },
      });
    } else if (op === "paid") {
      check(
        t.kind === "invoices" &&
          t.state === "unpaid" &&
          (internal.payment || internal.demo),
      );
      change(t, { state: "paid" });
      const deal = rows.find(
        (v) =>
          v.kind === "deals" &&
          v.data.proposal === t.data.proposal &&
          t.data.proposal,
      );
      if (deal) {
        change(deal, { state: "Won" });
        const lead = input.find(
          (v) =>
            v.kind === "leads" &&
            v.organisation_id === agency &&
            v.id === deal.data.lead,
        );
        if (lead) change(lead, { state: "Won" });
      }
      add("notifications", "Payment confirmed · " + t.title, {
        visibility: "admin",
        data: { invoice: t.id },
      });
      add("payments", t.title, {
        amount: t.amount,
        state: "captured",
        visibility: "admin",
        data: { key: internal.payment || "demo" + t.id, invoice: t.id },
      });
    } else if (op === "refund") {
      check(admin && t.kind === "invoices" && t.state === "paid" && body);
      change(t, { state: "refund_recorded", body });
    } else check(false);
  }
  add("audit_logs", op + " · " + (out[0]?.title || ""), {
    visibility: "admin",
    data: { actor: actor.uid, target: out[0]?.id || "" },
  });
  return out;
}
export function merge(rows: Row[], writes: Row[]) {
  return [...writes, ...rows.filter((r) => !writes.some((w) => w.id === r.id))];
}
