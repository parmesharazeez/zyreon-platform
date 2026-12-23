import EmailLink from "@/components/ui/EmailLink";
export const metadata = { title: "Working together | Zyreon" };
export default function Terms() {
  return (
    <article className="wrap band">
      <p className="label">Using this site</p>
      <h1>Working together</h1>
      <p className="lead mt-6">
        The diagnostic offers a starting point. Project examples and the demo
        workspace illustrate how we work. Demo actions are simulations and never
        publish content, send invitations or charge a card.
      </p>
      <p>
        We agree on scope, fees, timelines and ownership with you before a
        project starts. For questions, contact{" "}
        <EmailLink className="underline" />.
      </p>
    </article>
  );
}
