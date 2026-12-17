export type Fret = number | "x";

export type Chord = {
  name: string;
  full: string;
  level: "Beginner" | "Intermediate";
  frets: Fret[]; // low E string to high E string. 0 = open, "x" = muted
  fingers: number[]; // 0 = none. 1 index, 2 middle, 3 ring, 4 little
  tip: string;
};

export const chords: Chord[] = [
  {
    name: "Am",
    full: "A minor",
    level: "Beginner",
    frets: ["x", 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    tip: "Arch your fingers so the open A and high E strings ring clearly.",
  },
  {
    name: "Em",
    full: "E minor",
    level: "Beginner",
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    tip: "Two fingers and all six strings ring. A good first chord.",
  },
  {
    name: "G",
    full: "G major",
    level: "Beginner",
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    tip: "Press just behind the fret and let the three open strings ring.",
  },
  {
    name: "C",
    full: "C major",
    level: "Beginner",
    frets: ["x", 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    tip: "Start your strum from the A string. The low E string stays quiet.",
  },
  {
    name: "D",
    full: "D major",
    level: "Beginner",
    frets: ["x", "x", 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    tip: "Only the top four strings ring in this chord.",
  },
  {
    name: "A",
    full: "A major",
    level: "Beginner",
    frets: ["x", 0, 2, 2, 2, 0],
    fingers: [0, 0, 1, 2, 3, 0],
    tip: "Three fingers sit side by side on the second fret. Keep them close together.",
  },
  {
    name: "E",
    full: "E major",
    level: "Beginner",
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    tip: "The same shape as Am, moved down one string.",
  },
  {
    name: "Dm",
    full: "D minor",
    level: "Beginner",
    frets: ["x", "x", 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    tip: "Keep your first finger arched so the high E string rings.",
  },
  {
    name: "Bm",
    full: "B minor",
    level: "Intermediate",
    frets: ["x", 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    tip: "A barre chord: lay your first finger flat across the second fret, from the A string to the high E.",
  },
];

export const progressions = [
  { id: "g-d-em-c", label: "G, D, Em, C", chords: ["G", "D", "Em", "C"] },
  { id: "em-c-g-d", label: "Em, C, G, D", chords: ["Em", "C", "G", "D"] },
  { id: "am-dm-e-am", label: "Am, Dm, E, Am", chords: ["Am", "Dm", "E", "Am"] },
];
