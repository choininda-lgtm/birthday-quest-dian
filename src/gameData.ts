export type GameQuestion = {
  tag: string;
  prompt: string;
  sequence?: string[];
  story?: string;
  clues?: string[];
  options: string[];
  answer: number;
  explanation: string;
};

export type PatternOption = {
  symbol: string;
  rotate?: number;
  tone?: "pink" | "lavender";
};

export const numberQuestions: GameQuestion[] = [
  {
    tag: "SEQUENCE · 01",
    prompt: "What number completes the sequence?",
    sequence: ["2", "6", "12", "20", "30", "?"],
    options: ["36", "40", "42", "44"],
    answer: 2,
    explanation: "The differences are +4, +6, +8, +10, then +12. So 30 + 12 = 42.",
  },
  {
    tag: "SEQUENCE · 02",
    prompt: "One rule controls every step. Find the next value.",
    sequence: ["3", "7", "15", "31", "63", "?"],
    options: ["95", "126", "127", "129"],
    answer: 2,
    explanation: "Each number is doubled, then increased by 1: 63 × 2 + 1 = 127.",
  },
  {
    tag: "SEQUENCE · 03",
    prompt: "Two alternating patterns are hidden here. What comes next?",
    sequence: ["4", "7", "8", "14", "16", "28", "?"],
    options: ["30", "32", "42", "56"],
    answer: 1,
    explanation: "Odd positions double: 4, 8, 16, 32. Even positions also double: 7, 14, 28.",
  },
];

export const logicQuestions: GameQuestion[] = [
  {
    tag: "CASE FILE · 01",
    story:
      "At a late-night café, Arga, Bima, and Candra each ordered a different drink: coffee, tea, or soda.",
    clues: [
      "Arga did not order coffee.",
      "Bima never drinks anything carbonated.",
      "Candra ordered tea.",
    ],
    prompt: "Which assignment is the only possible one?",
    options: [
      "Arga—Soda, Bima—Coffee, Candra—Tea",
      "Arga—Tea, Bima—Coffee, Candra—Soda",
      "Arga—Soda, Bima—Tea, Candra—Coffee",
      "Arga—Coffee, Bima—Soda, Candra—Tea",
    ],
    answer: 0,
    explanation:
      "Candra has tea. Bima cannot have soda, so Bima must have coffee, leaving soda for Arga.",
  },
  {
    tag: "CASE FILE · 02",
    story:
      "Niko, Rafi, and Yoga arrived at mission control at 19:00, 19:15, and 19:30—one person at each time.",
    clues: [
      "Niko arrived before Yoga.",
      "Rafi was exactly 15 minutes late after the first arrival.",
      "Yoga did not arrive at 19:15.",
      "Niko was not the final arrival.",
    ],
    prompt: "Reconstruct the arrival order.",
    options: [
      "Rafi 19:00 · Niko 19:15 · Yoga 19:30",
      "Niko 19:00 · Rafi 19:15 · Yoga 19:30",
      "Niko 19:00 · Yoga 19:15 · Rafi 19:30",
      "Yoga 19:00 · Rafi 19:15 · Niko 19:30",
    ],
    answer: 1,
    explanation:
      "Yoga cannot be in the middle and must be after Niko, placing Yoga last. Niko is first and Rafi is 15 minutes later.",
  },
  {
    tag: "CASE FILE · 03",
    story:
      "Three locked drives—Alpha, Beta, and Gamma—hold music, photos, and game files. Each drive contains one file type.",
    clues: [
      "The photos are not on Alpha.",
      "Gamma contains neither photos nor music.",
      "The music is stored alphabetically before the photo drive.",
      "Every drive contains a different file type.",
    ],
    prompt: "Where are the files stored?",
    options: [
      "Alpha—Music, Beta—Photos, Gamma—Games",
      "Alpha—Games, Beta—Music, Gamma—Photos",
      "Alpha—Photos, Beta—Music, Gamma—Games",
      "Alpha—Music, Beta—Games, Gamma—Photos",
    ],
    answer: 0,
    explanation:
      "Gamma must contain games. Photos cannot be Alpha, so they are on Beta. That leaves music on Alpha, which also comes before Beta.",
  },
];

export type PatternQuestion = {
  tag: string;
  prompt: string;
  items: PatternOption[];
  options: PatternOption[];
  answer: number;
  explanation: string;
  difficulty: string;
};

export const patternQuestions: PatternQuestion[] = [
  {
    tag: "VISUAL MATRIX · 01",
    prompt: "Track the rotation. Which symbol comes next?",
    items: [
      { symbol: "▲", rotate: 0, tone: "pink" },
      { symbol: "▲", rotate: 90 },
      { symbol: "▲", rotate: 180, tone: "pink" },
      { symbol: "▲", rotate: 270 },
    ],
    options: [
      { symbol: "▲", rotate: 0 },
      { symbol: "▲", rotate: 90 },
      { symbol: "◆", rotate: 0 },
      { symbol: "▲", rotate: 180 },
    ],
    answer: 0,
    explanation:
      "The triangle rotates 90° clockwise each step and returns to its starting position.",
    difficulty: "HARD",
  },
  {
    tag: "VISUAL MATRIX · 02",
    prompt: "Shape and color follow separate rules. Complete both.",
    items: [
      { symbol: "●", tone: "pink" },
      { symbol: "■", tone: "lavender" },
      { symbol: "▲", tone: "pink" },
      { symbol: "●", tone: "lavender" },
      { symbol: "■", tone: "pink" },
    ],
    options: [{ symbol: "●" }, { symbol: "▲" }, { symbol: "■" }, { symbol: "◆" }],
    answer: 1,
    explanation:
      "Shapes repeat circle, square, triangle while colors alternate pink and lavender. Next is a lavender triangle.",
    difficulty: "EXPERT",
  },
  {
    tag: "VISUAL MATRIX · 03",
    prompt: "Follow the growing side-count and alternating orientation.",
    items: [
      { symbol: "▲", rotate: 0, tone: "pink" },
      { symbol: "◆", rotate: 45 },
      { symbol: "⬟", rotate: 0, tone: "pink" },
      { symbol: "⬢", rotate: 30 },
    ],
    options: [
      { symbol: "⬢", rotate: 0 },
      { symbol: "●", rotate: 0 },
      { symbol: "⬟", rotate: 180 },
      { symbol: "▲", rotate: 180 },
    ],
    answer: 1,
    explanation:
      "The figure gains one side each step (3, 4, 5, 6). The next is effectively a many-sided shape, represented by the circle.",
    difficulty: "MASTER",
  },
];
