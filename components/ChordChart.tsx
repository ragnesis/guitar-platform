type Fret = number | "x";

// frets are listed from the low E string to the high e string; 0 = open, "x" = muted
export default function ChordChart({
  name,
  frets,
  className = "w-32",
}: {
  name: string;
  frets: Fret[];
  className?: string;
}) {
  const x = (i: number) => 14 + i * 14;
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 98 104"
        role="img"
        aria-label={`${name} chord chart`}
        className="h-auto w-full">
        {[0, 1, 2, 3, 4].map((j) => (
          <line
            key={j}
            x1={14}
            x2={84}
            y1={26 + j * 18}
            y2={26 + j * 18}
            stroke="currentColor"
            strokeWidth={j === 0 ? 3 : 1}
            strokeOpacity={j === 0 ? 1 : 0.4}
          />
        ))}
        {frets.map((_, i) => (
          <line
            key={i}
            x1={x(i)}
            x2={x(i)}
            y1={26}
            y2={98}
            stroke="currentColor"
            strokeOpacity={0.55}
          />
        ))}
        {frets.map((f, i) =>
          f === "x" ? (
            <text
              key={i}
              x={x(i)}
              y={18}
              textAnchor="middle"
              fontSize={11}
              fill="currentColor">
              ×
            </text>
          ) : f === 0 ? (
            <circle
              key={i}
              cx={x(i)}
              cy={14}
              r={3.5}
              fill="none"
              stroke="currentColor"
            />
          ) : (
            <circle
              key={i}
              cx={x(i)}
              cy={26 + (f - 0.5) * 18}
              r={5.5}
              fill="currentColor"
            />
          ),
        )}
      </svg>
      <figcaption className="mt-1 text-center font-display text-lg">
        {name}
      </figcaption>
    </figure>
  );
}
