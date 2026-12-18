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
    name: "F",
    full: "F major",
    level: "Intermediate",
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    tip: "Lay your first finger flat across all six strings at the first fret. Until that works, Fmaj7 is a friendly stand-in.",
  },
  {
    name: "Fmaj7",
    full: "F major seventh",
    level: "Beginner",
    frets: ["x", "x", 3, 2, 1, 0],
    fingers: [0, 0, 3, 2, 1, 0],
    tip: "A soft, open sound. Many beginners use it in place of F while the barre is still hard.",
  },
  {
    name: "Cadd9",
    full: "C add nine",
    level: "Beginner",
    frets: ["x", 3, 2, 0, 3, 3],
    fingers: [0, 2, 1, 0, 3, 4],
    tip: "A C chord with a bright extra note. Keep your ring and little fingers on the two high strings.",
  },
  {
    name: "Dsus2",
    full: "D suspended second",
    level: "Beginner",
    frets: ["x", "x", 0, 2, 3, 0],
    fingers: [0, 0, 0, 1, 3, 0],
    tip: "Open and airy: it sounds neither major nor minor, because the middle note is left out.",
  },
  {
    name: "Dsus4",
    full: "D suspended fourth",
    level: "Beginner",
    frets: ["x", "x", 0, 2, 3, 3],
    fingers: [0, 0, 0, 1, 3, 4],
    tip: "It wants to resolve. Go to D by changing only the top note: the high e string moves from fret 3 to fret 2.",
  },
  {
    name: "G7",
    full: "G dominant seventh",
    level: "Beginner",
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
    tip: "The same shape as G, with the high e string dropping from fret 3 to fret 1.",
  },
  {
    name: "E7",
    full: "E dominant seventh",
    level: "Beginner",
    frets: [0, 2, 0, 1, 0, 0],
    fingers: [0, 2, 0, 1, 0, 0],
    tip: "Lift the finger on the D string from E major and you have E7, with its bluesy sound.",
  },
  {
    name: "A7",
    full: "A dominant seventh",
    level: "Beginner",
    frets: ["x", 0, 2, 0, 2, 0],
    fingers: [0, 0, 1, 0, 2, 0],
    tip: "Lift one finger from A major to get this bluesy sound.",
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

export type Progression = {
  id: string;
  label: string;
  chords: string[];
  pattern: string;
  songs: string[];
};

export const progressions: Progression[] = [
  {
    id: "g-d-em-c",
    label: "G, D, Em, C",
    chords: ["G", "D", "Em", "C"],
    pattern: "I, V, vi, IV",
    songs: ["Wagon Wheel"],
  },
  {
    id: "c-g-am-f",
    label: "C, G, Am, F",
    chords: ["C", "G", "Am", "F"],
    pattern: "I, V, vi, IV",
    songs: ["Let It Be"],
  },
  {
    id: "c-am-f-g",
    label: "C, Am, F, G",
    chords: ["C", "Am", "F", "G"],
    pattern: "I, vi, IV, V",
    songs: ["Stand By Me"],
  },
  {
    id: "am-f-c-g",
    label: "Am, F, C, G",
    chords: ["Am", "F", "C", "G"],
    pattern: "vi, IV, I, V",
    songs: ["Cheap Thrills"],
  },
  {
    id: "c-f-g",
    label: "C, F, G",
    chords: ["C", "F", "G"],
    pattern: "I, IV, V",
    songs: ["Stir It Up"],
  },
  {
    id: "g-c-d-g",
    label: "G, C, D, G",
    chords: ["G", "C", "D", "G"],
    pattern: "I, IV, V, I",
    songs: [],
  },
  {
    id: "em-c-g-d",
    label: "Em, C, G, D",
    chords: ["Em", "C", "G", "D"],
    pattern: "vi, IV, I, V",
    songs: [],
  },
  {
    id: "am-dm-e-am",
    label: "Am, Dm, E, Am",
    chords: ["Am", "Dm", "E", "Am"],
    pattern: "i, iv, V, i",
    songs: [],
  },
];
