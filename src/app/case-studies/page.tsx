import { Art, Heading, services, Start } from "@/components/agency/Studio";
export const metadata = { title: "Work | Zyreon" };
export default function Work() {
  return (
    <>
      <Heading
        label="Our work"
        lead="Three example briefs show what we’d change and how we’d measure it."
      >
        A closer <em>look.</em>
      </Heading>
      <div className="frame">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="spread case-example">
            <Art art={s.art} />
            <div>
              <p className="eyeline">{s.name}</p>
              <h2>{s.example}</h2>
              <p>{s.challenge}</p>
              <p>{s.solution}</p>
              <details>
                <summary>What we’d measure</summary>
                <p>{s.measure}</p>
              </details>
            </div>
          </section>
        ))}
      </div>
      <Start />
    </>
  );
}
