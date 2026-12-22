export default function Privacy() {
  return (
    <article className="wrap band">
      <p className="label">Privacy notice · Draft for review</p>
      <h1>Your information</h1>
      <p className="lead mt-6">
        Unfinished answers stay in this browser tab for up to a day. With your
        consent we use contact details and answers to assess your needs and
        follow up. Anyone with your result link can read the recommendation for
        seven days.
      </p>
      <p>
        Clerk handles sign-in. Vercel hosts the site. Workspace information is
        stored in PostgreSQL. People assigned to your organisation can see
        shared content. Avoid uploading sensitive personal information. If
        enabled, AI drafting may process selected material with OpenAI.
      </p>
      <p>
        Report expiry does not erase the enquiry. Contact{" "}
        <a className="underline" href="mailto:zyreonsupport@gmail.com">
          zyreonsupport@gmail.com
        </a>{" "}
        to withdraw consent, request access, correction or erasure, or raise a
        concern.
      </p>
    </article>
  );
}
