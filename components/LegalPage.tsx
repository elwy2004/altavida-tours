import type { LegalDoc } from "@/lib/legal";

/** Shared layout for the privacy policy and booking terms. */
export default function LegalPage({
  title,
  doc,
  englishNote,
}: {
  title: string;
  doc: LegalDoc;
  englishNote?: string;
}) {
  return (
    <>
      <section className="bg-ink pb-14 pt-40">
        <div className="container-x max-w-3xl">
          <p className="kicker">Alta Vida Tours</p>
          <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-6xl">{title}</h1>
          <p className="mt-5 text-sm uppercase tracking-[0.2em] text-cream/50">Last updated {doc.updated}</p>
          {englishNote && <p className="mt-4 text-cream/70">{englishNote}</p>}
        </div>
      </section>

      <section className="bg-cream py-16 text-ink md:py-20">
        <article className="container-x max-w-3xl">
          <p className="text-lg leading-relaxed text-ink/80">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-2xl text-ink md:text-3xl">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-ink/75">{p}</p>
              ))}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
