import { useState } from "react";
import { Kind, Row } from "@/lib/platform/model";
import { Action, channels, drafts } from "@/lib/platform/workflow";
export type Send = (a: Action) => Promise<boolean>;
export function Input({
  name,
  label,
  type = "text",
  value = "",
  optional = false,
}: {
  name: string;
  label: string;
  type?: string;
  value?: string;
  optional?: boolean;
}) {
  return (
    <label>
      {label}
      {type === "area" ? (
        <textarea
          name={name}
          className="field"
          defaultValue={value}
          required={!optional}
          maxLength={20000}
        />
      ) : (
        <input
          className="field"
          name={name}
          defaultValue={value}
          type={type}
          required={!optional}
          maxLength={300}
          step={type === "number" ? "0.01" : undefined}
          min={type === "number" ? 0 : undefined}
        />
      )}
    </label>
  );
}
export function Composer({
  kind,
  org,
  send,
  label,
  ai = false,
  admin = false,
  lead,
  service,
}: {
  kind: Kind;
  org: string;
  send: Send;
  label: string;
  admin?: boolean;
  ai?: boolean;
  lead?: Row;
  service?: Row;
}) {
  const isDraft = drafts.includes(kind),
    proposal = kind === "proposals";
  const [error, setError] = useState("");
  return (
    <details className="panel">
      <summary>+ {label}</summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const submitter = (e.nativeEvent as SubmitEvent).submitter;
          const d = new FormData(form);
          const val = (key: string) =>
            String(d.get(key) || "").trim() || undefined;
          const a: Action = {
            org,
            kind,
            op:
              submitter?.getAttribute("value") === "generate"
                ? "generate"
                : "add",
            title: val("title"),
            body: val("body"),
            due: val("due"),
            email: val("email"),
            source: val("source"),
            channel: val("channel"),
            leadId: proposal ? lead?.id : undefined,
          };
          if (kind === "organisations") a.org = crypto.randomUUID();
          if (kind === "invitations") {
            a.op = "invite";
            a.state = val("role");
          }
          if (val("amount")) a.amount = Math.round(Number(val("amount")) * 100);
          if (val("tax")) a.tax = Math.round(Number(val("tax")) * 100);
          if (kind === "metrics") {
            a.previous = Number(val("previous"));
            a.current = Number(val("current"));
          }
          if (kind === "documents") {
            const file = d.get("file") as File;
            if (file.size > 500000) {
              setError("Choose a file smaller than 500 KB.");
              return;
            }
            a.title = file.name;
            a.file = await new Promise((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result));
              reader.onerror = () => resolve("");
              reader.readAsDataURL(file);
            });
          }
          if (await send(a)) {
            form.reset();
            setError("");
          }
        }}
      >
        {kind === "documents" ? (
          <label>
            PDF, PNG or JPEG · 500 KB maximum
            <input
              className="field"
              type="file"
              name="file"
              required
              accept="image/png,image/jpeg,application/pdf"
            />
          </label>
        ) : kind === "invitations" ? (
          <label>
            Role
            <select className="field" name="role">
              <option value="member">Member · can approve</option>
              {admin && (
                <>
                  <option value="owner">Owner · includes billing</option>
                  <option value="collaborator">
                    Collaborator · assigned work
                  </option>
                </>
              )}
            </select>
          </label>
        ) : (
          <Input
            name="title"
            label={
              kind === "organisations"
                ? "Organisation name"
                : kind === "contacts"
                  ? "Contact name"
                  : kind === "messages"
                    ? "Subject"
                    : "Title"
            }
            value={service?.title || lead?.title}
          />
        )}
        {["leads", "contacts", "invitations", "proposals"].includes(kind) && (
          <Input
            type="email"
            name="email"
            label="Email address"
            value={lead?.data.email}
          />
        )}
        {kind === "content_items" && (
          <label>
            Channel
            <select className="field" name="channel">
              {channels.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        )}
        {!["organisations", "invitations", "documents", "metrics"].includes(
          kind,
        ) && (
          <Input
            name="body"
            type="area"
            label={
              isDraft
                ? "Draft or instructions for the first version"
                : "Details"
            }
            value={service?.body}
            optional={[
              "contacts",
              "tasks",
              "meetings",
              "milestones",
              "leads",
            ].includes(kind)}
          />
        )}
        {["contacts", "tasks", "meetings", "metrics", "milestones"].includes(
          kind,
        ) && (
          <Input
            name="due"
            type={kind === "meetings" ? "datetime-local" : "date"}
            label={
              kind === "contacts"
                ? "Next follow-up"
                : kind === "meetings"
                  ? "Meeting time · IST"
                  : "Date"
            }
            optional={kind === "contacts"}
          />
        )}
        {(kind === "metrics" || kind === "contacts") && (
          <Input
            name="source"
            type="url"
            label="Source URL · HTTPS"
            optional={kind === "contacts"}
          />
        )}
        {kind === "metrics" && (
          <div className="twos">
            <Input type="number" name="previous" label="Previous value" />
            <Input type="number" name="current" label="Current value" />
          </div>
        )}
        {(proposal || kind === "services") && (
          <Input
            type="number"
            name="amount"
            label="Fee · INR"
            value={service?.amount ? String(service.amount / 100) : ""}
          />
        )}
        {proposal && (
          <Input
            type="number"
            name="tax"
            label="Applicable tax % · enter only if required"
            value="0"
          />
        )}
        <div className="actions">
          <button className="btn" type="submit">
            {kind === "invitations"
              ? "Create invitation link"
              : isDraft
                ? "Save for review"
                : "Save"}
          </button>
          {isDraft && admin && (
            <button className="btn btn--ghost" type="submit" value="generate">
              {ai ? "Draft with AI" : "Generate mock draft"}
            </button>
          )}
        </div>
        {error && <p role="alert">{error}</p>}
      </form>
    </details>
  );
}
const topics = [
  "Who do you help, and what changes for them?",
  "What makes your offer different?",
  "Which themes and tone fit your brand?",
  "What evidence can we use? Which claims must we avoid?",
  "What should change this month?",
];
export function Onboard({ send, org }: { send: Send; org: string }) {
  const [step, setStep] = useState(0),
    [answers, setAnswers] = useState<string[]>([]);
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        e.preventDefault();
        if (step < 4) setStep(step + 1);
        else if (
          await send({
            org,
            op: "add",
            kind: "activities",
            title: "Onboarding",
            body: topics.map((q, i) => q + "\n" + answers[i]).join("\n\n"),
          })
        ) {
          setStep(0);
          setAnswers([]);
        }
      }}
    >
      <p className="label">Question {step + 1} / 5</p>
      <h3>{topics[step]}</h3>
      <textarea
        aria-label={topics[step]}
        className="field"
        value={answers[step] || ""}
        required
        maxLength={3000}
        onChange={(e) => {
          const copy = answers.slice();
          copy[step] = e.target.value;
          setAnswers(copy);
        }}
      />
      <div className="actions">
        {step > 0 && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setStep(step - 1)}
          >
            Back
          </button>
        )}
        <button className="btn">
          {step === 4 ? "Submit answers" : "Continue"}
        </button>
      </div>
    </form>
  );
}
