import EmailLink from "@/components/ui/EmailLink";
export const metadata = { title: "Privacy | Zyreon" };
export default function Privacy() {
  return (
    <article className="wrap band">
      <p className="label">Privacy</p>
      <h1>Your information</h1>
      <p className="lead mt-6">
        The brand diagnostic runs in your browser. The client demo uses
        fictional examples. Reloading resets the demo. Please use sample details
        only.
      </p>
      <p>
        Our host, Netlify, processes website requests to deliver the pages. When
        you open a Gmail draft, Google receives the draft details. You decide
        whether to send it. If you email us, we use the information you share to
        respond to your enquiry.
      </p>
      <p>
        For questions or requests about your information, write to{" "}
        <EmailLink className="underline" subject="Privacy request" />.
      </p>
    </article>
  );
}
