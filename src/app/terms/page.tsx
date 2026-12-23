import EmailLink from "@/components/ui/EmailLink";
export default function Terms() {
  return (
    <article className="wrap band">
      <p className="label">Terms · Draft for review</p>
      <h1>Working together</h1>
      <p className="lead mt-6">
        Diagnostics offer guidance. Outcomes depend on your circumstances. Only
        share work you have permission to use. Keep invitations private.
      </p>
      <p>
        Review each version before approval. Scope, fees, ownership and
        cancellation are governed by your signed engagement. Simulated payments
        and publishing have no external effect. Direct questions to{" "}
        <EmailLink className="underline" subject="Working with Zyreon" />.
      </p>
    </article>
  );
}
