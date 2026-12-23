"use client";
import EmailLink from "@/components/ui/EmailLink";
import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Sections } from "./Sections";
import Image from "next/image";
import Link from "next/link";
import {
  FileCheck2,
  ReceiptText,
  UserRound,
  CalendarClock,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react";
import Papa from "papaparse";
import {
  Actor,
  agency,
  Kind,
  roleFor,
  Row,
  visible,
} from "@/lib/platform/model";
import {
  action,
  connections,
  drafts,
  merge,
  phases,
  stages,
  transition,
} from "@/lib/platform/workflow";
import { mockDraft, prompts, version } from "@/lib/platform/prompts";
import { evaluatePrompts } from "@/lib/platform/evaluations";
import { customer } from "@/lib/platform/demo";
import { Composer, Onboard, Send } from "./Forms";
import { download, money, ref, Review } from "./Review";
import { DraftTools, Explanation } from "./DraftTools";
import { calendarFile, Dispatch } from "@/lib/platform/events";
import { Outbox } from "./Dispatch";
import Calendar from "./Calendar";
import "./workspace.css";

type Props = {
  initial: Row[];
  actor: Actor;
  demo?: boolean;
  initialClient?: boolean;
  accountAction?: React.ReactNode;
  ai?: boolean;
  razorpay?: string;
  live?: Dispatch[];
  base?: string;
};
const names: Partial<Record<Kind, string>> = {
  content_items: "Studio",
  brand_profiles: "Brand hub",
  reports: "Reports",
  proposals: "Proposals",
  tasks: "Project",
  meetings: "Meetings",
  leads: "CRM",
  contacts: "Pipeline",
  invoices: "Billing",
  jobs: "Jobs",
  messages: "Messages",
  notifications: "Notifications",
};

export default function Workspace({
  initial,
  actor,
  demo,
  initialClient = false,
  accountAction,
  ai,
  razorpay,
  live = [],
  base = "",
}: Props) {
  const router = useRouter();
  const [today] = useState(() =>
    new Date(Date.now() + 19800000).toISOString().slice(0, 10),
  );
  const [sandbox, setSandbox] = useState(initial),
    [asClient, setAsClient] = useState(initialClient);
  const [buyer, setBuyer] = useState<Actor>();
  const user = demo && asClient ? buyer || customer : actor;
  const all = demo ? visible(sandbox, user) : initial;
  const orgs = all.filter((r) => r.kind === "organisations");
  const options = orgs.map((r) => ({ id: r.id, title: r.title }));
  for (const v of all)
    if (
      v.visibility === "buyer" &&
      !options.some((o) => o.id === v.organisation_id)
    )
      options.push({ id: v.organisation_id, title: "Proposal · " + v.title });

  const [selected, select] = useState("");
  const org =
    options.find((o) => o.id === selected)?.id ||
    orgs[0]?.id ||
    all.find((r) => r.visibility === "buyer")?.organisation_id ||
    agency;
  const role = roleFor(all, user, org);
  const admin = user.admin,
    owner = role === "owner",
    staff = admin || role === "collaborator",
    billing = admin || owner || role === "buyer";
  const rows = all.filter((r) => r.organisation_id === org);
  const find = (k: Kind) =>
    rows.filter((r) => r.kind === k && r.state !== "archived");
  const [tab, setTab] = useState(
    admin ? "Today" : role === "buyer" ? "Proposals" : "Home",
  );
  const [notice, say] = useState(""),
    [link, setLink] = useState(""),
    [saving, busy] = useState(false);
  const [pending, refresh] = useTransition();
  const [board, setBoard] = useState(false);
  const [lead, setLead] = useState<Row>(),
    [service, setService] = useState<Row>();
  const [query, search] = useState("");
  const [scope, setScope] = useState("");
  const [pinned, pin] = useState("");
  const [headingDay] = useState(() =>
    new Date(today + "T12:00:00+05:30").toLocaleDateString("en-GB", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "Asia/Kolkata",
    }),
  );
  const [checks, setChecks] = useState<ReturnType<typeof evaluatePrompts>>([]);
  const global =
    admin &&
    [
      "Today",
      "CRM",
      "Organisations",
      "Services",
      "Review queue",
      "AI usage",
      "Jobs",
      "Audit log",
      "Templates",
      "Calls",
      "Outbox",
      "Privacy",
    ].includes(tab);
  useEffect(() => {
    const restore = () => {
      const pair = window.history.state?.workspace;
      if (pair && pair.uid === user.uid) {
        pin("");
        setTab(pair.tab);
        select(pair.org);
        say("");
        setLink("");
        search("");
        setScope("");
      }
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [user.uid]);
  const go = (to: string, id?: string, focusId = "") => {
    pin(focusId);
    if (!demo) {
      if (!history.state?.workspace)
        history.replaceState(
          { ...history.state, workspace: { uid: user.uid, org, tab } },
          "",
        );
      history.pushState(
        {
          ...history.state,
          workspace: {
            uid: user.uid,
            org: id && id !== agency ? id : org,
            tab: to,
          },
        },
        "",
        "#" + to.toLowerCase().replaceAll(" ", "-"),
      );
    }
    if (id && id !== agency) select(id);
    setTab(to);
    say("");
    setLink("");
    search("");
    setScope("");
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const send: Send = async (a) => {
    busy(true);
    say("");
    setLink("");
    try {
      if (demo) {
        const valid = action.safeParse(a);
        if (!valid.success)
          throw Error("Please check the form fields and try again.");
        const writes = transition(sandbox, user, valid.data, {
          demo: true,
          inviteHash: "demo",
          generated:
            a.op === "generate" || a.op === "explain"
              ? mockDraft(a, sandbox)
              : undefined,
        });
        setSandbox(merge(sandbox, writes));
      } else {
        const res = await fetch("/api/platform", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(a),
        });
        const data = await res.json();
        if (!res.ok) throw Error(data.error || "Please retry.");
        if (data.invite) setLink(location.origin + data.invite);
        refresh(() => router.refresh());
      }

      if (a.op === "accept") go("Billing", a.org);
      if (a.kind === "proposals") setLead(undefined);
      if (a.op === "activate") {
        go("Onboarding", a.org);
      }
      if (a.kind === "organisations") {
        select(a.org);
        go(lead ? "Proposals" : "Project", a.org);
      }
      say(
        a.op === "invite"
          ? demo
            ? "Mock invitation created. No link was sent."
            : "Copy this private link now. It expires in seven days."
          : a.op === "release"
            ? "Shared for approval."
            : a.op === "generate" && !ai
              ? "Mock draft saved. Review the text before sharing."
              : a.op === "approve"
                ? "Version approved."
                : a.op === "change"
                  ? "Your feedback was sent to the team."
                  : a.op === "comment"
                    ? "Comment added."
                    : a.op === "add" && a.title === "Onboarding"
                      ? "Answers saved. Add reference files or review your project."
                      : "Saved.",
      );
      return true;
    } catch (e) {
      say(e instanceof Error ? e.message : "Please try again.");
      return false;
    } finally {
      busy(false);
    }
  };
  const compose = (kind: Kind, label: string, id = org) => (
    <Composer
      key={kind + (lead?.id || "") + (service?.id || "")}
      kind={kind}
      org={id}
      send={send}
      label={label}
      ai={ai}
      admin={admin}
      lead={kind === "organisations" || kind === "proposals" ? lead : undefined}
      service={kind === "proposals" ? service : undefined}
    />
  );
  const orgName = (id: string) =>
    orgs.find((v) => v.id === id)?.title || "Zyreon";
  const groups: Record<string, string[]> =
    role === "buyer"
      ? { Account: ["Proposals", "Billing"] }
      : {
          ...(admin
            ? {
                Agency: [
                  "Today",
                  "Review queue",
                  "CRM",
                  "Organisations",
                  "Calls",
                ],
                "Client work": ["Project", "Studio", "Calendar", "Messages"],
              }
            : {
                Workspace: [
                  "Home",
                  "Approvals",
                  "Project",
                  "Studio",
                  "Calendar",
                  "Messages",
                ],
                "My project": ["Onboarding", "Brand hub", "Files", "Reports"],
              }),
          Resources: [
            ...(admin
              ? ["Onboarding", "Brand hub", "Approvals", "Files", "Reports"]
              : []),
            "Meetings",
            "Pipeline",
            "Ask workspace",
            "Notifications",
          ],
          ...(billing
            ? {
                Account: [
                  "Proposals",
                  "Billing",
                  "Team",
                  "Integrations",
                  "Settings",
                  ...(!admin ? ["Privacy"] : []),
                ],
              }
            : { "My account": ["Privacy"] }),
          ...(admin
            ? {
                Operations: [
                  "Outbox",
                  "Services",
                  "Templates",
                  "AI usage",
                  "Jobs",
                  "Audit log",
                  "Privacy",
                ],
              }
            : {}),
        };
  const empty = (message = "Nothing here yet.") => (
    <div className="panel muted">{message}</div>
  );
  const article = (r: Row) => (
    <article key={r.id}>
      <div className="line">
        <span className="label">
          {r.kind.replaceAll("_", " ")} · {r.created_at.slice(0, 10)}
        </span>
        <span className="signal">
          {r.data.revokedUser ? "Revoked" : r.state}
        </span>
      </div>
      <h3>{r.title}</h3>
      {r.body && <p className="copy">{r.body}</p>}
      {r.due && <p>{r.due.replace("T", " ")} IST</p>}
      {r.kind === "meetings" && ["booked", "open"].includes(r.state) && (
        <button
          className="btn btn--ghost"
          onClick={() => download("meeting.ics", calendarFile(r))}
        >
          Add to calendar
        </button>
      )}
      {r.kind === "meetings" && r.data.email && <p>{r.data.email}</p>}
      {admin && r.kind === "meetings" && r.state === "available" && (
        <button
          className="btn btn--ghost"
          onClick={() => send({ ...ref(r), op: "withdraw" })}
        >
          Withdraw time
        </button>
      )}
      {admin &&
        ((r.kind === "memberships" && !r.data.revokedUser) ||
          (r.kind === "invitations" && r.state === "pending")) && (
          <button
            className="btn btn--ghost"
            onClick={() => {
              if (
                confirm(
                  "Revoke access for " +
                    r.title +
                    " in " +
                    orgName(r.organisation_id) +
                    "?",
                )
              )
                send({ ...ref(r), op: "revoke" });
            }}
          >
            Revoke access
          </button>
        )}
      {admin && r.kind === "settings" && r.state === "requested" && (
        <>
          <p>
            {r.data.email} · {orgName(r.organisation_id)}
          </p>
          <button
            className="btn"
            onClick={() => {
              const body = prompt(
                "Describe the completed action. This will only close the request.",
              );
              if (body) send({ ...ref(r), op: "resolve", body });
            }}
          >
            Record resolution
          </button>
        </>
      )}
      {r.data.resolution && <p>{r.data.resolution}</p>}
      {r.data.source && (
        <a
          className="underline"
          href={r.data.source}
          rel="noreferrer"
          target="_blank"
        >
          Source ↗
        </a>
      )}
      {r.data.author && <p className="muted small">{r.data.author}</p>}
      {r.kind === "documents" && !r.data.file && (
        <p>File signing is unavailable.</p>
      )}
      {r.kind === "documents" && r.data.file && (
        <a className="btn" download={r.title} href={r.data.file}>
          Download
        </a>
      )}
      {["tasks", "milestones"].includes(r.kind) && (
        <button
          className="btn btn--ghost"
          onClick={() => send({ ...ref(r), op: "complete" })}
        >
          <Check size={14} />
          {r.state === "done" ? "Reopen" : "Mark complete"}
        </button>
      )}
      {r.kind === "jobs" && ["failed", "queued"].includes(r.state) && (
        <button
          className="btn"
          onClick={() =>
            send({ ...ref(r), op: r.state === "failed" ? "retry" : "run" })
          }
        >
          {r.state === "failed" ? "Retry job" : "Run due mock post"}
        </button>
      )}
      {r.kind === "services" && (
        <div className="line">
          {money(r.amount || 0)}
          <button
            className="btn"
            onClick={() => {
              setService(r);
              go("Proposals");
            }}
          >
            Use in proposal
          </button>
        </div>
      )}
      {r.kind === "audit_logs" && (
        <p className="small muted">
          {orgName(r.organisation_id)} · {r.data.actor} · {r.data.target}
        </p>
      )}
      {r.kind === "ai_runs" && (
        <p>
          {orgName(r.organisation_id)} · {r.data.model} · v{r.data.version} ·{" "}
          {r.data.tokens} tokens · {r.data.latency} ms · {money(r.amount || 0)}
        </p>
      )}
    </article>
  );
  const list = (items: Row[], msg?: string) =>
    items.length ? items.map(article) : empty(msg);
  const review = (r: Row) => (
    <Review
      key={r.id + r.revision}
      r={r}
      role={role}
      rows={all.filter((x) => x.organisation_id === r.organisation_id)}
      send={send}
      email={user.email}
    />
  );
  const relevant = admin ? all : rows;
  const needsReview = relevant.filter(
    (r) =>
      drafts.includes(r.kind) &&
      (staff
        ? ["admin_review", "changes_requested"].includes(r.state)
        : r.state === "client_review"),
  );
  const unpaid = relevant.filter(
    (r) => r.kind === "invoices" && r.state === "unpaid",
  );
  const fresh = all.filter((r) => r.kind === "leads" && r.state === "New");
  const tasks = relevant.filter(
    (r) => ["tasks", "milestones"].includes(r.kind) && r.state !== "done",
  );
  const overdue = tasks.filter((r) => r.due && r.due < today);
  const followups = relevant
    .filter(
      (r) =>
        ["leads", "contacts"].includes(r.kind) &&
        r.due &&
        r.due.slice(0, 10) <= today &&
        !["Closed", "Won"].includes(r.state),
    )
    .sort((a, b) => a.due.localeCompare(b.due));
  const failed = all.filter((r) => r.kind === "jobs" && r.state === "failed");
  const project = find("projects")[0];
  const nextMeeting = rows
    .filter((r) => r.kind === "meetings" && r.due >= today)
    .sort((a, b) => a.due.localeCompare(b.due))[0];
  const stats: [string, Row[]][] = [
    ["Review", needsReview],
    ["Follow-ups", followups],
    ...(admin
      ? ([
          ["New leads", fresh],
          ["Overdue", overdue],
          ["Failed jobs", failed],
        ] as [string, Row[]][])
      : ([["Open tasks", tasks]] as [string, Row[]][])),
    ...(billing ? ([["Unpaid", unpaid]] as [string, Row[]][]) : []),
  ];
  const inbox = [...new Set(stats.flatMap(([, items]) => items))];
  const focus =
    stats.find(([label, items]) => scope === label && items.length)?.[1] ||
    inbox;
  const firstVisit =
    !admin &&
    !find("activities").some((r) => r.title === "Onboarding") &&
    !find("brand_profiles").length;
  const actionFor = (r: Row) => {
    if (needsReview.includes(r))
      return [
        admin
          ? "Review queue"
          : staff
            ? names[r.kind] || "Studio"
            : "Approvals",
        admin || staff ? "Review draft" : "Give feedback",
        FileCheck2,
      ] as const;
    if (r.kind === "invoices")
      return ["Billing", "View invoice", ReceiptText] as const;
    if (followups.includes(r))
      return [names[r.kind] || "Pipeline", "Follow up", CalendarClock] as const;
    if (r.kind === "leads") return ["CRM", "View enquiry", UserRound] as const;
    if (r.kind === "jobs") return ["Jobs", "Check issue", AlertCircle] as const;
    return ["Project", "View task", ClipboardCheck] as const;
  };
  const kindForTab: Record<string, Kind> = {
    "Brand hub": "brand_profiles",
    Studio: "content_items",
    Reports: "reports",
    Proposals: "proposals",
  };
  const records: Record<string, [Kind, string]> = {
    Files: ["documents", "Upload a file"],
    Messages: ["messages", "Post a workspace message"],
    Meetings: ["meetings", "Record a meeting"],
    Notifications: ["notifications", ""],
    Services: ["services", "Add a service"],
    Jobs: ["jobs", ""],
    "Audit log": ["audit_logs", ""],
    "AI usage": ["ai_runs", ""],
    Settings: ["settings", "Record a preference"],
  };
  const prioritise = (list: Row[]) =>
    pinned
      ? [...list].sort(
          (a, b) => Number(b.id === pinned) - Number(a.id === pinned),
        )
      : list;
  function contacts() {
    const crm = tab === "CRM";
    const contacts = prioritise(
      crm ? all.filter((r) => r.kind === "leads") : find("contacts"),
    ).filter((r) =>
      (r.title + r.data.email).toLowerCase().includes(query.toLowerCase()),
    );
    const card = (r: Row) => (
      <article key={r.id}>
        <div className="line">
          <h3>{r.title}</h3>
          <select
            aria-label={"Stage for " + r.title}
            value={r.state}
            onChange={(e) =>
              send({ ...ref(r), op: "stage", state: e.target.value })
            }
          >
            {stages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <p>
          {r.data.name} {r.data.email}
        </p>
        <p className="copy">{r.body}</p>
        {r.due && <p>Follow up · {r.due}</p>}
        <form
          key={r.revision}
          onSubmit={(e) => {
            e.preventDefault();
            const due = String(new FormData(e.currentTarget).get("date"));
            send({ ...ref(r), op: "followup", due });
          }}
        >
          <label>
            Next follow-up
            <input
              type="date"
              name="date"
              className="field"
              defaultValue={r.due.slice(0, 10)}
            />
          </label>
          <button className="btn btn--ghost">Save follow-up</button>
        </form>
        {r.data.source && (
          <a className="underline" href={r.data.source} rel="noreferrer">
            View source
          </a>
        )}
        {crm ? (
          <>
            <p className="muted">
              {[
                r.data.stage,
                r.data.bottleneck,
                r.data.timeline,
                r.data.website,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {r.data.bottleneck && <Explanation lead={r} ai={ai} send={send} />}
            <button
              className="btn"
              onClick={() => {
                setLead(r);
                go("Organisations");
              }}
            >
              Prepare proposal <ArrowRight size={14} />
            </button>
          </>
        ) : (
          <EmailLink
            className="btn btn--ghost"
            to={r.data.email}
            subject=""
            body={"Hello " + r.title + ",\n\n"}
          >
            Open Gmail draft
          </EmailLink>
        )}
      </article>
    );
    return (
      <>
        {compose(
          crm ? "leads" : "contacts",
          crm ? "Add a lead" : "Add contact and follow-up",
          crm ? agency : org,
        )}
        <div className="line">
          <label>
            Search
            <input
              className="field"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <button className="btn btn--ghost" onClick={() => setBoard(!board)}>
            {board ? "Table view" : "Board view"}
          </button>
        </div>
        {!crm && (
          <div className="actions">
            <button
              className="underline"
              onClick={() =>
                download(
                  "contacts.csv",
                  Papa.unparse(
                    contacts.map((r) => ({
                      name: r.title,
                      email: r.data.email,
                      notes: r.body,
                      date: r.due,
                    })),
                    { escapeFormulae: true },
                  ),
                )
              }
            >
              Export CSV
            </button>
            <label>
              Import CSV · name, email, notes, date · up to 20 rows
              <input
                type="file"
                accept=".csv"
                className="field"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (file.size > 100000) return say("File exceeds 100 KB.");
                  const { data, errors } = Papa.parse<Record<string, string>>(
                    await file.text(),
                    { header: true, skipEmptyLines: true },
                  );
                  if (
                    errors.length ||
                    data.length > 20 ||
                    data.some((v) => !v.name || !v.email)
                  )
                    return say("Check the CSV headers, email and row count.");
                  let n = 0;
                  for (const v of data) {
                    if (
                      !(await send({
                        op: "add",
                        kind: "contacts",
                        org,
                        title: v.name,
                        email: v.email,
                        body: v.notes,
                        due: v.date || undefined,
                      }))
                    )
                      return;
                    n++;
                  }
                  say(n + " contacts imported.");
                }}
              />
            </label>
          </div>
        )}
        {board ? (
          <div className="board mt-6">
            {stages.map((s) => (
              <section key={s}>
                <p className="label">{s}</p>
                {contacts.filter((r) => r.state === s).map(card)}
              </section>
            ))}
          </div>
        ) : contacts.length ? (
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Stage</th>
                  <th>{crm ? "Enquiry" : "Follow-up"}</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.title}
                      <br />
                      <span className="muted small">{r.data.email}</span>
                    </td>
                    <td>{r.state}</td>
                    <td>
                      <details open={pinned === r.id || undefined}>
                        <summary>{r.due || "View details"}</summary>
                        {card(r)}
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          empty("No matching contacts.")
        )}
      </>
    );
  }
  function content() {
    if (tab === "Today" || tab === "Home")
      return (
        <>
          <div className="agenda">
            <div className="agenda-copy">
              <span>{admin ? "All organisations" : orgName(org)}</span>
              <h2>
                {firstVisit
                  ? "Let’s get started"
                  : needsReview.length
                    ? needsReview.length === 1
                      ? "One item to review"
                      : needsReview.length + " items to review"
                    : inbox.length
                      ? "Your next steps"
                      : admin && !orgs.length
                        ? "Set up your first project"
                        : "You’re all caught up"}
              </h2>
              {firstVisit ? (
                <button className="btn" onClick={() => go("Onboarding")}>
                  Start onboarding <ArrowRight size={15} />
                </button>
              ) : needsReview.length ? (
                <button
                  className="btn"
                  onClick={() =>
                    go(
                      actionFor(needsReview[0])[0],
                      needsReview[0].organisation_id,
                      needsReview[0].id,
                    )
                  }
                >
                  {admin
                    ? "Open review queue"
                    : staff
                      ? "Review draft"
                      : "Review now"}{" "}
                  <ArrowRight size={15} />
                </button>
              ) : admin ? (
                <button className="btn" onClick={() => go("Organisations")}>
                  Add organisation <Plus size={15} />
                </button>
              ) : (
                <button className="btn" onClick={() => go("Project")}>
                  View project <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
          <div className="agenda-row">
            <h2>{admin ? "Inbox" : "To do"}</h2>
            {admin && needsReview.length > 0 && (
              <button className="textlink" onClick={() => go("Organisations")}>
                <Plus size={15} />
                Add organisation
              </button>
            )}
          </div>
          {!!inbox.length && (
            <div className="filters">
              <button
                aria-pressed={focus === inbox}
                onClick={() => setScope("")}
              >
                All <span>{inbox.length}</span>
              </button>
              {stats
                .filter(([, v]) => v.length)
                .map(([name, items]) => (
                  <button
                    key={name}
                    aria-pressed={scope === name}
                    onClick={() => setScope(scope === name ? "" : name)}
                  >
                    {name}
                    <span>{items.length}</span>
                  </button>
                ))}
            </div>
          )}
          {!focus.length &&
            empty("No pending actions. New requests will appear here.")}
          {focus.map((r) => {
            const [destination, action, Icon] = actionFor(r);
            return (
              <button
                key={r.id}
                className="item request"
                onClick={() => go(destination, r.organisation_id, r.id)}
              >
                <span className="task-icon">
                  <Icon size={19} />
                </span>
                <span className="request-info">
                  <strong>{r.title}</strong>
                  <span>
                    {orgName(r.organisation_id)} · {names[r.kind] || "Project"}
                    {r.due && " · " + r.due.slice(0, 10)}
                  </span>
                </span>
                <span className="request-action">{action}</span>
                <ChevronRight size={17} />
              </button>
            );
          })}
          {!admin && (
            <div className="twos">
              <div>
                <h2>Next meeting</h2>
                {nextMeeting
                  ? article(nextMeeting)
                  : empty("No upcoming meeting.")}
              </div>
              <div>
                <h2>Latest results</h2>
                {list(
                  find("reports")
                    .filter((r) => r.state === "approved")
                    .slice(0, 1),
                  "Your reviewed reports will appear here.",
                )}
              </div>
            </div>
          )}
        </>
      );
    if (tab === "Organisations")
      return (
        <>
          {lead && (
            <p>
              Preparing a proposal for {lead.title}. Create or select a
              workspace.{" "}
              <button className="underline" onClick={() => setLead(undefined)}>
                Clear
              </button>
            </p>
          )}
          {compose("organisations", "Create organisation")}
          {orgs.map((r) => (
            <button
              className="item"
              key={r.id}
              onClick={() => go(lead ? "Proposals" : "Project", r.id)}
            >
              {r.title}
              <ArrowUpRight size={16} />
            </button>
          ))}
        </>
      );
    if (tab === "Outbox" && admin)
      return (
        <Outbox
          demo={!!demo}
          items={all}
          live={live}
          base={
            base ||
            (typeof window === "undefined" ? "" : window.location.origin)
          }
        />
      );
    if (tab === "Calls") {
      const slots = all
        .filter(
          (r) =>
            r.kind === "meetings" &&
            r.organisation_id === agency &&
            r.state !== "withdrawn",
        )
        .sort((a, b) => a.due.localeCompare(b.due));
      return (
        <>
          <form
            className="panel"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const due = String(new FormData(form).get("due"));
              if (await send({ org: agency, op: "slot", due })) form.reset();
            }}
          >
            <label>
              Offer a 30-minute review · IST, on the hour or half hour
              <input
                type="datetime-local"
                className="field"
                name="due"
                step="1800"
                required
              />
            </label>
            <button className="btn">Offer this time</button>
          </form>
          <h2>Booked reviews</h2>
          {list(
            slots.filter((r) => r.state === "booked"),
            "No booked calls.",
          )}
          <h2>Available times</h2>
          {list(
            slots.filter((r) => r.state === "available"),
            "Add a time to offer booking on private reports.",
          )}
        </>
      );
    }
    if (tab === "Privacy") {
      const policy = all.find(
        (r) =>
          r.kind === "settings" &&
          r.title === "Lead retention" &&
          r.organisation_id === agency,
      );
      const days = Number(policy?.data.days || 90);
      const aged = all.filter(
        (r) =>
          r.kind === "leads" &&
          new Date(today).getTime() - Date.parse(r.created_at) >
            days * 86400000,
      );
      return admin ? (
        <>
          <h2>Requests</h2>
          {list(
            all.filter(
              (r) =>
                r.kind === "settings" &&
                ["requested", "resolved"].includes(r.state),
            ),
            "No requests received.",
          )}
          <form
            className="panel"
            onSubmit={(e) => {
              e.preventDefault();
              send({
                op: "policy",
                org: agency,
                amount: Number(new FormData(e.currentTarget).get("days")),
              });
            }}
          >
            <label>
              Review leads after this many days
              <input
                className="field"
                name="days"
                type="number"
                min="1"
                max="3650"
                defaultValue={days}
                required
              />
            </label>
            <button className="btn">Save review period</button>
          </form>
          <p>
            These records require manual review. Nothing is erased
            automatically.
          </p>
          {list(aged, "No records due for review.")}
        </>
      ) : (
        <>
          <button
            className="btn btn--ghost"
            onClick={() =>
              download("workspace.json", JSON.stringify(rows, null, 2))
            }
          >
            Export accessible workspace data
          </button>
          <form
            className="panel"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget,
                d = new FormData(form);
              if (
                await send({
                  org,
                  op: "privacy",
                  title: String(d.get("request")),
                  body: String(d.get("notes")),
                })
              )
                form.reset();
            }}
          >
            <label>
              Submit a request to Parmeshar
              <select className="field" name="request">
                {[
                  "Access request",
                  "Correction request",
                  "Erasure request",
                  "Withdraw consent",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              What should we review?
              <textarea className="field" name="notes" required />
            </label>
            <button className="btn">Submit for manual review</button>
          </form>
        </>
      );
    }
    if (tab === "CRM") return contacts();
    if (tab === "Review queue" || tab === "Approvals") {
      const items =
        tab === "Review queue"
          ? needsReview
          : rows.filter(
              (r) => drafts.includes(r.kind) && r.state === "client_review",
            );
      return items.length
        ? prioritise(items).map((r) => (
            <section key={r.id}>
              {admin && <p className="label">{orgName(r.organisation_id)}</p>}
              {review(r)}
            </section>
          ))
        : empty("No reviews pending.");
    }
    if (tab === "Templates")
      return (
        <>
          <section className="panel">
            <h2>Template checks</h2>
            <p>
              Use fictional workspaces to check task selection, source handling,
              client separation and warnings for unsupported claims. This runs
              locally and cannot measure live model quality.
            </p>
            <button
              className="btn btn--ghost"
              onClick={() => setChecks(evaluatePrompts())}
            >
              Run template checks
            </button>
            <p role="status">
              {checks.length > 0 &&
                checks.filter((c) => c.passed).length +
                  " of " +
                  checks.length +
                  " passed"}
            </p>
          </section>
          {Object.entries(prompts).map(([k, v]) => (
            <article key={k}>
              <p className="label">
                {k} · v{version}
                {checks.length > 0 &&
                  (checks.find((c) => c.name === k)?.passed
                    ? " · Passed"
                    : " · Check failed")}
              </p>
              {v}
            </article>
          ))}
          {compose("prompt_versions", "Save a candidate prompt", agency)}
          {all.filter((r) => r.kind === "prompt_versions").map(article)}
        </>
      );
    if (!global && org === agency)
      return (
        <button className="btn" onClick={() => go("Organisations")}>
          Create your first organisation
        </button>
      );
    if (tab === "Pipeline")
      return (
        <>
          {contacts()}
          {compose("activities", "Log outreach or a reply")}
          {find("activities")
            .filter((r) => r.title !== "Onboarding")
            .map(article)}
        </>
      );
    if (tab === "Ask workspace") {
      const words = query
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((s) => s.length > 2);
      const matches = rows.filter(
        (r) =>
          drafts.includes(r.kind) &&
          r.state === "approved" &&
          words.some((s) => (r.title + " " + r.body).toLowerCase().includes(s)),
      );
      return (
        <>
          <p>
            Search approved work in this organisation. Results quote the
            original material.
          </p>
          <label>
            What do you need to know?
            <input
              className="field"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          {query &&
            (matches.length
              ? matches.map((r) => (
                  <article key={r.id}>
                    <p className="copy">{r.body}</p>
                    <button
                      className="underline"
                      onClick={() => go(names[r.kind] || "Studio", org, r.id)}
                    >
                      {r.title} · v{r.revision} · {r.created_at.slice(0, 10)} ↗
                    </button>
                  </article>
                ))
              : empty("No approved material answers that yet."))}
        </>
      );
    }
    if (tab === "Onboarding")
      return (
        <>
          {find("activities").some((r) => r.title === "Onboarding") ? (
            <>
              <p>
                Your onboarding answers are saved. Add any useful files or open
                your project to see what’s next.
              </p>
              <button className="btn" onClick={() => go("Project")}>
                View project <ArrowRight size={16} />
              </button>
              <details className="panel">
                <summary>Submit updated answers</summary>
                <Onboard org={org} send={send} />
              </details>
            </>
          ) : (
            <Onboard org={org} send={send} />
          )}
          <button className="underline" onClick={() => go("Files")}>
            Add reference files
          </button>
          {list(
            find("activities").filter((r) => r.title === "Onboarding"),
            "No responses yet.",
          )}
        </>
      );
    if (tab === "Project")
      return (
        <>
          {project && (
            <div className="stats">
              {phases.map((phase, i) => (
                <button
                  disabled={!staff}
                  key={phase}
                  className={phase === project.state ? "signal" : ""}
                  onClick={() =>
                    send({ ...ref(project), op: "stage", state: phase })
                  }
                >
                  <span className="label block">0{i + 1}</span>
                  {phase}
                </button>
              ))}
            </div>
          )}
          {compose("milestones", "Add milestone")}
          {compose("tasks", "Add task")}
          {list(prioritise([...find("milestones"), ...find("tasks")]))}
        </>
      );
    if (tab === "Calendar")
      return (
        <Calendar
          rows={rows}
          send={send}
          admin={admin}
          open={(r) => go(names[r.kind] || "Project", r.organisation_id, r.id)}
        />
      );
    if (kindForTab[tab]) {
      const kind = kindForTab[tab],
        items = prioritise(find(kind));
      return (
        <>
          {tab === "Studio" && (
            <>
              {admin &&
                find("brand_profiles").some((v) => v.state === "approved") && (
                  <DraftTools org={org} rows={rows} send={send} ai={ai} />
                )}
              {compose("ideas", "Add an idea or monthly goal")}
              {find("ideas").map(article)}
            </>
          )}
          {tab === "Reports" && admin && (
            <>
              {compose("metrics", "Add a sourced metric")}
              {find("metrics").map(article)}
            </>
          )}
          {tab === "Proposals" && admin && (
            <p className="muted">
              Sharing grants the named buyer access at /login. Send the link
              yourself. Test billing only.
            </p>
          )}
          {staff &&
            (tab !== "Proposals" || admin) &&
            (tab === "Studio" &&
            !find("brand_profiles").some((v) => v.state === "approved")
              ? empty("Drafting opens after the client approves a brand brief.")
              : tab === "Brand hub" && items.length
                ? null
                : compose(kind, "Create draft"))}
          {items.length ? items.map(review) : empty("No work to show yet.")}
          {tab === "Brand hub" && (
            <>
              {compose("personas", "Add audience persona")}
              {compose("proof_items", "Add supporting evidence")}
              {[...find("personas"), ...find("proof_items")].map(article)}
            </>
          )}
        </>
      );
    }
    if (tab === "Team")
      return (
        <>
          {compose("invitations", "Invite a teammate")}
          <p>
            Invitations are bound to the verified email and expire after seven
            days. Share links privately.
          </p>
          {list([...find("memberships"), ...find("invitations")])}
        </>
      );
    if (tab === "Billing")
      return (
        <>
          <p className="label">Test mode · No real charges</p>
          {!find("invoices").length && empty("Accepted proposals appear here.")}
          {demo && role === "buyer" && (
            <p>
              Simulate the payment below, then activate the workspace to begin
              onboarding.
            </p>
          )}
          {prioritise(find("invoices")).map((r) => (
            <article key={r.id}>
              <span className="signal">
                {r.data.revokedUser ? "Revoked" : r.state}
              </span>
              <h3>{r.title}</h3>
              <p>
                {money(r.amount!)} · {r.data.email}
              </p>
              <p>{r.body}</p>
              {r.state === "unpaid" &&
                (demo ? (
                  <button
                    className="btn"
                    onClick={() => send({ ...ref(r), op: "paid" })}
                  >
                    Simulate payment
                  </button>
                ) : r.data.order && razorpay ? (
                  <button className="btn" onClick={() => checkout(r, razorpay)}>
                    Pay test invoice
                  </button>
                ) : admin && razorpay ? (
                  <button
                    className="btn"
                    onClick={() => send({ ...ref(r), op: "order" })}
                  >
                    Create test order
                  </button>
                ) : (
                  <p>Test checkout is awaiting configuration.</p>
                ))}
              {role === "buyer" &&
                r.state === "paid" &&
                r.data.email === user.email && (
                  <button
                    className="btn btn--accent"
                    onClick={() => send({ ...ref(r), op: "activate" })}
                  >
                    Activate workspace
                  </button>
                )}
              {admin && r.state === "paid" && (
                <button
                  className="btn btn--ghost"
                  onClick={() => {
                    const body = prompt(
                      "Enter the external refund reference. This does not move money.",
                    );
                    if (body) send({ ...ref(r), op: "refund", body });
                  }}
                >
                  Record refund
                </button>
              )}
            </article>
          ))}
        </>
      );
    if (tab === "Integrations")
      return (
        <>
          <p>
            All connections below are simulations. No external access is
            granted.
          </p>
          <div className="twos">
            {connections.map((title) => {
              const item = find("integrations").find((r) => r.title === title);
              const state = item?.state || "offline";
              return (
                <article key={title}>
                  <p className="label">Mock · {state}</p>
                  <h3>{title}</h3>
                  <p>
                    {state === "failed"
                      ? "Simulated connection failure"
                      : item
                        ? "Last change · " + item.created_at.slice(0, 10)
                        : "No sync yet"}
                  </p>
                  <div className="actions">
                    {["connected", "offline", "failed"]
                      .filter((s) => state !== s)
                      .map((s) => (
                        <button
                          className="btn btn--ghost"
                          key={s}
                          onClick={() =>
                            send({ op: "connect", org, title, state: s })
                          }
                        >
                          {s === "failed"
                            ? "Test failure"
                            : s === "offline"
                              ? "Disconnect"
                              : state === "failed"
                                ? "Retry"
                                : "Connect"}
                        </button>
                      ))}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      );
    if (records[tab]) {
      const [kind, label] = records[tab];
      const items = prioritise(
        global ? all.filter((r) => r.kind === kind) : find(kind),
      );
      return (
        <>
          {label && compose(kind, label, global ? agency : org)}
          {tab === "Meetings" && admin && (
            <DraftTools org={org} rows={rows} send={send} ai={ai} meeting />
          )}
          {tab === "Settings" && (
            <>
              <p>
                India · Asia/Kolkata · INR. Contact Zyreon to request a change
                or deletion.
              </p>
              <button
                className="btn"
                onClick={() =>
                  download("workspace.json", JSON.stringify(rows, null, 2))
                }
              >
                Export accessible data
              </button>
            </>
          )}
          {tab === "AI usage" && (
            <h2>
              Total · {money(items.reduce((s, r) => s + Number(r.amount), 0))}
            </h2>
          )}
          {list(items)}
        </>
      );
    }
  }
  async function checkout(r: Row, key: string) {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onerror = () => say("Unable to load test checkout.");
    script.onload = () => {
      const { Razorpay } = window as unknown as {
        Razorpay: new (o: object) => { open: () => void };
      };
      new Razorpay({
        key,
        order_id: r.data.order,
        currency: "INR",
        amount: r.amount,
        handler: () => {
          say("Awaiting signed payment confirmation. Refresh to check.");
          router.refresh();
        },
      }).open();
    };
    document.head.appendChild(script);
  }
  return (
    <section className="wrap desk">
      <header className="deskbar">
        <Link aria-label="Zyreon home" href="/">
          <Image
            src="/assets/zyreon-wordmark.png"
            alt="Zyreon"
            width={96}
            height={20}
          />
        </Link>
        <div className="org-switch">
          {" "}
          {options.length > 0 && (
            <select
              aria-label="Organisation"
              value={org}
              onChange={(e) => {
                setLead(undefined);
                setService(undefined);
                go(
                  roleFor(all, user, e.target.value) === "buyer"
                    ? "Proposals"
                    : "Project",
                  e.target.value,
                );
              }}
            >
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="desk-user">
          <span className="avatar">
            {admin ? "P" : user.email[0].toUpperCase()}
          </span>
          <div>
            <strong>{admin ? "Parmeshar" : user.email}</strong>
            <span>{admin ? "Founder workspace" : role + " workspace"}</span>
          </div>
          {!demo && accountAction}
        </div>
      </header>
      {demo && !actor.admin && (
        <div className="demo-bar">
          <span>Client demo · Fictional data · Reload to reset</span>
          <Link className="btn" href="/contact">
            Talk to Zyreon
          </Link>
        </div>
      )}
      {demo && actor.admin && (
        <div className="demo-bar">
          <span>Fictional demo · Reload to reset</span>
          {!asClient &&
            Array.from(
              new Set(
                rows
                  .filter(
                    (r) => r.kind === "proposals" && r.visibility === "buyer",
                  )
                  .map((r) => r.data.email),
              ),
            ).map((email) => (
              <button
                className="btn btn--accent"
                key={email}
                onClick={() => {
                  setBuyer({ uid: "demo:" + email, email, admin: false });
                  setAsClient(true);
                  go("Proposals", org);
                }}
              >
                View as buyer · {email}
              </button>
            ))}
          <button
            className="btn"
            onClick={() => {
              setBuyer(undefined);
              setAsClient(!asClient);
              go(asClient ? "Today" : "Home");
              if (!asClient) select("");
            }}
          >
            {asClient ? "View as founder" : "View as client"}
          </button>
        </div>
      )}
      {(saving || pending || notice || link) && (
        <div className="notice" role="status">
          {saving || pending ? "Saving…" : notice}
          {link && (
            <input
              className="field"
              aria-label="Invitation link"
              readOnly
              value={link}
              onFocus={(e) => e.target.select()}
            />
          )}
        </div>
      )}
      <div className="layout">
        <Sections
          key={user.uid}
          groups={groups}
          go={go}
          tab={tab}
          count={needsReview.length}
        />
        <fieldset
          disabled={saving || pending}
          className="min-w-0"
          key={org + tab + role}
        >
          <div className="title-row">
            <h1>{tab === "Home" ? "Overview" : tab}</h1>
            <span>
              {tab === "Home" || tab === "Today"
                ? headingDay
                : global
                  ? "All organisations"
                  : orgName(org)}
            </span>
          </div>
          {content()}
        </fieldset>
      </div>
    </section>
  );
}
