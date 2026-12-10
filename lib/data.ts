export type Lesson = {
  id: string;
  title: string;
  duration: string;
  isFreePreview: boolean;
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number; // in rupees
  description: string;
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    id: "c1",
    slug: "guitar-basics",
    title: "Guitar Basics",
    level: "Beginner",
    price: 999,
    description:
      "Hold the guitar, learn your first chords and play your first song.",
    lessons: [
      {
        id: "l1",
        title: "Parts of the guitar and tuning",
        duration: "8:30",
        isFreePreview: true,
      },
      {
        id: "l2",
        title: "Your first three chords",
        duration: "14:10",
        isFreePreview: false,
      },
      {
        id: "l3",
        title: "Strumming patterns",
        duration: "12:45",
        isFreePreview: false,
      },
      {
        id: "l4",
        title: "Play your first song",
        duration: "18:20",
        isFreePreview: false,
      },
    ],
  },
  {
    id: "c2",
    slug: "chords-and-rhythm",
    title: "Chords and Rhythm",
    level: "Intermediate",
    price: 1499,
    description:
      "Barre chords, smooth transitions and rhythm that sounds natural.",
    lessons: [
      {
        id: "l5",
        title: "Barre chords made easy",
        duration: "16:00",
        isFreePreview: true,
      },
      {
        id: "l6",
        title: "Chord transitions",
        duration: "11:30",
        isFreePreview: false,
      },
      {
        id: "l7",
        title: "Rhythm and timing",
        duration: "13:15",
        isFreePreview: false,
      },
    ],
  },
  {
    id: "c3",
    slug: "lead-guitar",
    title: "Lead Guitar and Solos",
    level: "Advanced",
    price: 1999,
    description: "Scales, bends, vibrato and building your own solos.",
    lessons: [
      {
        id: "l8",
        title: "Pentatonic scale boxes",
        duration: "15:40",
        isFreePreview: true,
      },
      {
        id: "l9",
        title: "Bends and vibrato",
        duration: "12:10",
        isFreePreview: false,
      },
      {
        id: "l10",
        title: "Build your first solo",
        duration: "20:05",
        isFreePreview: false,
      },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export type Notice = {
  id: string;
  type: "announcement" | "sale" | "notice";
  title: string;
  body: string;
  date: string;
};

export const notices: Notice[] = [
  {
    id: "n1",
    type: "sale",
    title: "Winter sale: 30% off Guitar Basics",
    body: "Use code WINTER30 at checkout until the end of the month.",
    date: "10 Dec 2026",
  },
  {
    id: "n2",
    type: "announcement",
    title: "New lesson added to Chords and Rhythm",
    body: "Lesson 8 on fingerpicking patterns is now live.",
    date: "5 Dec 2026",
  },
  {
    id: "n3",
    type: "notice",
    title: "Live Q&A this Sunday",
    body: "Bring your questions. Details will be posted here.",
    date: "1 Dec 2026",
  },
];

export type Enrollment = { courseSlug: string; completedLessons: number };

// pretend the logged-in learner owns these
export const enrollments: Enrollment[] = [
  { courseSlug: "guitar-basics", completedLessons: 1 },
];
