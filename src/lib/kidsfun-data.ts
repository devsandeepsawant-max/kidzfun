export type AgeBand = "3-5" | "6-8" | "9-10";

export type DifficultyLevel = "sprouts" | "builders" | "inventors";

export interface AgeBandInfo {
  id: AgeBand;
  label: string;
  subtitle: string;
  badgeColor: string;
  difficulty: DifficultyLevel;
}

export interface LearningWorld {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "Math" | "Science" | "Art & Music" | "Reading & Logic";
  ageBands: AgeBand[];
  accentBg: string;
  accentPill: string;
  stars: number;
  sampleActivities: string[];
  recommendedTab: "math" | "music" | "trivia";
}

export interface WonderFactCard {
  id: string;
  category: string;
  question: string;
  answer: string;
  funFact: string;
  color: string;
  emoji: string;
}

export interface SynthKey {
  note: string;
  label: string;
  frequency: number;
  color: string;
}

export interface StickerOption {
  id: string;
  label: string;
  emoji: string;
  bg: string;
}

export interface ParentFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const AGE_BANDS: AgeBandInfo[] = [
  {
    id: "3-5",
    label: "3–5 Years",
    subtitle: "Little Sprouts",
    badgeColor: "#FFD166",
    difficulty: "sprouts",
  },
  {
    id: "6-8",
    label: "6–8 Years",
    subtitle: "Curious Builders",
    badgeColor: "#06D6A0",
    difficulty: "builders",
  },
  {
    id: "9-10",
    label: "9–10 Years",
    subtitle: "Young Inventors",
    badgeColor: "#38BDF8",
    difficulty: "inventors",
  },
];

export const LEARNING_WORLDS: LearningWorld[] = [
  {
    id: "number-reef",
    title: "Number Reef",
    tagline: "Count, pop & splash with friendly sea creatures",
    description:
      "Turn addition, number sense, and speedy patterns into an ocean bubble adventure with visual counters.",
    category: "Math",
    ageBands: ["3-5", "6-8", "9-10"],
    accentBg: "#38BDF8",
    accentPill: "#E0F2FE",
    stars: 3,
    sampleActivities: [
      "Bubble Pop Sums & Number Bonds",
      "Skip-Counting Treasure Trail",
      "Fraction Pizza Reef Builder",
    ],
    recommendedTab: "math",
  },
  {
    id: "rainbow-studio",
    title: "Rainbow Sound Studio",
    tagline: "Compose happy melodies & stamp wild sticker art",
    description:
      "A gentle creative playground where every note sounds harmonious and kids express stories with shapes and stickers.",
    category: "Art & Music",
    ageBands: ["3-5", "6-8"],
    accentBg: "#FF6B6B",
    accentPill: "#FFE4E6",
    stars: 2,
    sampleActivities: [
      "Pentatonic Rainbow Xylophone",
      "Sticker Storybook Scene Maker",
      "Rhythm Clap & Echo Jam",
    ],
    recommendedTab: "music",
  },
  {
    id: "cosmic-academy",
    title: "Cosmic Wonder Lab",
    tagline: "Explore planets, dinosaurs & everyday science",
    description:
      "Bite-sized curiosity cards and mini experiments designed to spark big 'Why?' questions at home or school.",
    category: "Science",
    ageBands: ["3-5", "6-8", "9-10"],
    accentBg: "#8B5CF6",
    accentPill: "#EDE9FE",
    stars: 3,
    sampleActivities: [
      "Solar System Flip Trivia",
      "Sink or Float Kitchen Science",
      "Animal Superpowers Match-Up",
    ],
    recommendedTab: "trivia",
  },
  {
    id: "puzzle-treehouse",
    title: "Story & Logic Treehouse",
    tagline: "Crack secret codes, phonics & pattern puzzles",
    description:
      "Build reading confidence and step-by-step thinking through cozy interactive riddles and visual logic quests.",
    category: "Reading & Logic",
    ageBands: ["3-5", "6-8", "9-10"],
    accentBg: "#06D6A0",
    accentPill: "#D1FAE5",
    stars: 3,
    sampleActivities: [
      "Rhyme Rocket Word Builder",
      "Maze Logic Coding Blocks",
      "Mystery Pattern Detective",
    ],
    recommendedTab: "trivia",
  },
  {
    id: "robo-garage",
    title: "Robo-Maker Garage",
    tagline: "Build logic loops & turbo math challenges",
    description:
      "Level up with multi-step arithmetic, gear ratios, and playful logic puzzles tailored for growing minds.",
    category: "Math",
    ageBands: ["6-8", "9-10"],
    accentBg: "#FFD166",
    accentPill: "#FEF3C7",
    stars: 3,
    sampleActivities: [
      "Multiplication Gear Spinners",
      "Robot Path Debugger",
      "Beat-the-Clock Star Sprint",
    ],
    recommendedTab: "math",
  },
];

export const WONDER_CARDS: WonderFactCard[] = [
  {
    id: "space-venus",
    category: "Space",
    question: "Which planet spins backwards compared to Earth?",
    answer: "Venus!",
    funFact: "On Venus, the sun rises in the west and sets in the east.",
    color: "#8B5CF6",
    emoji: "🪐",
  },
  {
    id: "nature-octopus",
    category: "Ocean",
    question: "How many hearts does an octopus have?",
    answer: "3 Hearts!",
    funFact:
      "Two hearts pump blood to the gills, and one pumps blood to the rest of its body.",
    color: "#38BDF8",
    emoji: "🐙",
  },
  {
    id: "science-rainbow",
    category: "Light",
    question: "What shape is a full rainbow from an airplane?",
    answer: "A Complete Circle!",
    funFact:
      "The ground blocks the bottom half when we look from Earth, so we usually see an arch.",
    color: "#FF6B6B",
    emoji: "🌈",
  },
  {
    id: "dino-trex",
    category: "Dinosaurs",
    question: "Which bird alive today is a close relative of T. rex?",
    answer: "The Chicken!",
    funFact:
      "Scientists found that birds evolved from theropod dinosaurs millions of years ago.",
    color: "#06D6A0",
    emoji: "🦖",
  },
];

export const SYNTH_KEYS: SynthKey[] = [
  { note: "C5", label: "Do", frequency: 523.25, color: "#FF6B6B" },
  { note: "D5", label: "Re", frequency: 587.33, color: "#FF9F43" },
  { note: "E5", label: "Mi", frequency: 659.25, color: "#FFD166" },
  { note: "G5", label: "So", frequency: 783.99, color: "#06D6A0" },
  { note: "A5", label: "La", frequency: 880.0, color: "#38BDF8" },
  { note: "C6", label: "Do!", frequency: 1046.5, color: "#8B5CF6" },
];

export const STICKER_OPTIONS: StickerOption[] = [
  { id: "star", label: "Star", emoji: "⭐", bg: "#FFD166" },
  { id: "rocket", label: "Rocket", emoji: "🚀", bg: "#38BDF8" },
  { id: "dino", label: "Dino", emoji: "🦕", bg: "#06D6A0" },
  { id: "rainbow", label: "Rainbow", emoji: "🌈", bg: "#FF6B6B" },
  { id: "unicorn", label: "Sparkle", emoji: "🦄", bg: "#E9D5FF" },
  { id: "planet", label: "Planet", emoji: "🪐", bg: "#FDE68A" },
];

export const PARENT_FAQS: ParentFaqItem[] = [
  {
    id: "ad-free",
    question: "Is KidsFun really 100% ad-free with no hidden pop-ups?",
    answer:
      "Yes! KidsFun never shows third-party ads, external clickbait links, or surprise in-app purchase prompts inside children's play spaces.",
  },
  {
    id: "screen-time",
    question: "How do you keep screen time active and healthy?",
    answer:
      "Every mini-adventure lasts 3–5 minutes with natural 'pause & celebrate' moments, gentle visual pacing, and zero infinite-scroll or dark-pattern streaks.",
  },
  {
    id: "privacy",
    question: "What information do you collect about my child?",
    answer:
      "We follow a privacy-first approach: kids can play directly in the Play Lab with zero sign-up required, and Starter Passes only ask for a parent email and first name.",
  },
  {
    id: "devices",
    question: "Which devices work best with KidsFun?",
    answer:
      "KidsFun is built responsive-first with oversized touch targets, so it plays smoothly on phones, iPads/tablets, Chromebooks, and desktop browsers.",
  },
];

