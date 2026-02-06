export type ExamLevel = "junior-cert" | "leaving-cert";

export const examLevels: { value: ExamLevel; label: string }[] = [
  { value: "junior-cert", label: "Junior Cert" },
  { value: "leaving-cert", label: "Leaving Cert" },
];

export const topics: Record<ExamLevel, string[]> = {
  "junior-cert": [
    "Number Systems",
    "Integers & Rational Numbers",
    "Fractions, Decimals & Percentages",
    "Ratio & Proportion",
    "Algebra — Expressions & Equations",
    "Algebra — Inequalities",
    "Functions & Graphs",
    "Coordinate Geometry — The Line",
    "Geometry — Theorems & Proofs",
    "Geometry — Constructions",
    "Geometry — Transformations",
    "Trigonometry",
    "Length, Area & Volume",
    "Statistics — Representing Data",
    "Statistics — Analysing Data",
    "Probability",
    "Sets & Venn Diagrams",
    "Pattern & Sequences",
  ],
  "leaving-cert": [
    "Algebra — Expressions & Factoring",
    "Algebra — Equations & Inequalities",
    "Complex Numbers",
    "Sequences & Series",
    "Financial Maths",
    "Functions & Graphs",
    "Differentiation — First Principles & Rules",
    "Differentiation — Applications",
    "Integration",
    "Coordinate Geometry — The Line",
    "Coordinate Geometry — The Circle",
    "Trigonometry — Ratios & Identities",
    "Trigonometry — Equations & Graphs",
    "Geometry — Theorems & Proofs",
    "Length, Area & Volume",
    "Statistics — Representing & Analysing Data",
    "Probability — Rules & Expected Value",
    "Probability — Distributions",
    "Inferential Statistics",
  ],
};

export const difficulties = ["Easy", "Medium", "Hard"] as const;
export type Difficulty = (typeof difficulties)[number];
