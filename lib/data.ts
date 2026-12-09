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
