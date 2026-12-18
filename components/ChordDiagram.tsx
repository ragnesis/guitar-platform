import type { Chord } from "@/lib/chords";

const X = (i: number) => 30 + i * 16;
const NUT = 40;
const ROW = 20;
const MOVE =
  "transform 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 250ms ease";
const FADE = "opacity 250ms ease";
const STRING_NAMES = ["E", "A", "D", "G", "B", "e"];

function describe(chord: Chord) {
  const strings = chord.frets.map((f, i) => {
    const name = STRING_NAMES[i];
    return f === "x"
      ? `${name} muted`
      : f === 0
        ? `${name} open`
        : `${name} fret ${f}`;
  });
  return `${chord.full} chord. ${strings.join(", ")}.`;
}

export default function ChordDiagram({
  chord,
  className = "max-w-75",
}: {
  chord: Chord;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 150"
      role="img"
      aria-label={describe(chord)}
      className={`h-auto w-full text-ink ${className}`}>
      {/* frets: the thick top line is the nut */}
      {[0, 1, 2, 3, 4].map((j) => (
        <line
          key={j}
          x1={X(0)}
          x2={X(5)}
          y1={NUT + j * ROW}
          y2={NUT + j * ROW}
          stroke="currentColor"
          strokeWidth={j === 0 ? 3.5 : 1}
          strokeOpacity={j === 0 ? 1 : 0.35}
        />
      ))}

      {/* strings */}
      {STRING_NAMES.map((_, i) => (
        <line
          key={i}
          x1={X(i)}
          x2={X(i)}
          y1={NUT}
          y2={NUT + 4 * ROW}
          stroke="currentColor"
          strokeOpacity={0.55}
        />
      ))}

      {/* open and muted markers above the nut */}
      {chord.frets.map((f, i) => (
        <g key={`m${i}`}>
          <circle
            cx={X(i)}
            cy={26}
            r={4.5}
            fill="none"
            stroke="currentColor"
            style={{ opacity: f === 0 ? 1 : 0, transition: FADE }}
          />
          <text
            x={X(i)}
            y={31}
            textAnchor="middle"
            fontSize={14}
            fill="currentColor"
            style={{ opacity: f === "x" ? 1 : 0, transition: FADE }}>
            ×
          </text>
        </g>
      ))}

      {/* finger dots glide between positions */}
      {chord.frets.map((f, i) => {
        const fret = typeof f === "number" ? f : 0;
        const pressed = fret > 0;
        const y = pressed ? NUT + (fret - 0.5) * ROW : NUT;
        return (
          <g
            key={`d${i}`}
            style={{
              transform: `translate(${X(i)}px, ${y}px)`,
              opacity: pressed ? 1 : 0,
              transition: MOVE,
            }}>
            <circle r={7.5} className="fill-honey" />
            <text
              y={3.5}
              textAnchor="middle"
              fontSize={10}
              fontWeight={700}
              className="fill-paper">
              {chord.fingers[i] || ""}
            </text>
          </g>
        );
      })}

      {/* string names */}
      {STRING_NAMES.map((n, i) => (
        <text
          key={n + i}
          x={X(i)}
          y={NUT + 4 * ROW + 20}
          textAnchor="middle"
          fontSize={11}
          className="fill-ink-soft font-mono">
          {n}
        </text>
      ))}
    </svg>
  );
}
