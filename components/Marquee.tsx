export default function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  const group = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li
          key={`${t}-${i}`}
          className="flex items-center whitespace-nowrap font-display text-3xl font-black uppercase tracking-wide sm:text-6xl">
          <span className="px-6">{t}</span>
          <span aria-hidden className="text-honey">
            &bull;
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Topics covered"
      className="marquee border-b border-ink/15 py-6">
      <div className="marquee-fade overflow-hidden">
        <div className="marquee-track">
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  );
}
