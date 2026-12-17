import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section
      aria-labelledby="stories-title"
      className="mx-auto max-w-6xl px-6 py-24">
      <h2
        id="stories-title"
        className="font-display text-5xl font-black uppercase leading-none">
        What students say
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <figure className="border-l-4 border-honey pl-6 sm:pl-8">
          <blockquote className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            “{lead.quote}”
          </blockquote>
          <figcaption className="mt-6 text-ink-soft">
            <span className="font-semibold text-ink">{lead.name}</span>,{" "}
            {lead.detail}
          </figcaption>
        </figure>
        {rest.length > 0 && (
          <div className="space-y-8">
            {rest.map((t) => (
              <figure
                key={t.name + t.quote}
                className="border-t border-ink/15 pt-6">
                <blockquote className="text-lg leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-3 text-sm text-ink-soft">
                  <span className="font-semibold text-ink">{t.name}</span>,{" "}
                  {t.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
