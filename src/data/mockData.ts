// src/data/mockData.ts

export type Course = {
  id: string;
  code: string;
  name: string;
  department: string;
  professorId: string;
  avgRating: number;   // overall 1–5
  difficulty: number;  // 1–5 (higher = harder)
  workload: number;    // 1–5 (higher = more hours)
  description: string;
  tags: string[];
  demandIndex?: number; // synthetic "Coursicle-style" demand metric 0–1
};

export type Professor = {
  id: string;
  name: string;
  department: string;
  rmpRating: number;      // overall 1–5
  rmpDifficulty: number;  // 1–5
  wouldTakeAgain: number; // percentage
  rmpTags: string[];
};

export type Review = {
  id: string;
  courseId: string;
  professorId: string;
  rating: number;
  difficulty: number;
  workload: number;
  comment: string;
  createdAt: string; // ISO-ish date string
};

export type CourseMessage = {
  id: string;
  author: string;
  timestamp: string;
  text: string;
};

// --------------------
// PROFESSORS
// --------------------

export const professors: Professor[] = [
  {
    id: "dunn",
    name: "Prof. Dunn",
    department: "Economics",
    rmpRating: 4.7,
    rmpDifficulty: 3.8,
    wouldTakeAgain: 92,
    rmpTags: ["clear grader", "fair exams", "problem-set heavy"],
  },
  {
    id: "oconnor",
    name: "Prof. O'Connor",
    department: "Accountancy",
    rmpRating: 4.5,
    rmpDifficulty: 3.3,
    wouldTakeAgain: 88,
    rmpTags: ["lots of examples", "helpful office hours", "organized"],
  },
  {
    id: "griffith",
    name: "Prof. Griffith",
    department: "Marketing",
    rmpRating: 4.6,
    rmpDifficulty: 3.0,
    wouldTakeAgain: 90,
    rmpTags: ["engaging lectures", "group projects", "real-world cases"],
  },
  {
    id: "smith",
    name: "Prof. Smith",
    department: "Finance",
    rmpRating: 4.4,
    rmpDifficulty: 3.6,
    wouldTakeAgain: 86,
    rmpTags: ["recruiting relevant", "fast-paced", "clear slides"],
  },
  {
    id: "baker",
    name: "Prof. Baker",
    department: "Economics",
    rmpRating: 4.3,
    rmpDifficulty: 3.2,
    wouldTakeAgain: 84,
    rmpTags: ["storytelling", "macro focus", "big-picture"],
  },
  {
    id: "lee",
    name: "Prof. Lee",
    department: "Marketing",
    rmpRating: 4.5,
    rmpDifficulty: 3.1,
    wouldTakeAgain: 89,
    rmpTags: ["participation matters", "creative projects", "cases"],
  },
  {
    id: "cheng",
    name: "Prof. Cheng",
    department: "Finance",
    rmpRating: 4.2,
    rmpDifficulty: 3.9,
    wouldTakeAgain: 82,
    rmpTags: ["quant heavy", "cold calls", "challenging exams"],
  },
  {
    id: "williams",
    name: "Prof. Williams",
    department: "Accountancy",
    rmpRating: 4.3,
    rmpDifficulty: 3.4,
    wouldTakeAgain: 85,
    rmpTags: ["detail oriented", "lots of practice", "exam-style examples"],
  },
];

// --------------------
// COURSES
// --------------------

export const courses: Course[] = [
  {
    id: "econ-10010",
    code: "ECON 10010",
    name: "Principles of Microeconomics",
    department: "Economics",
    professorId: "baker",
    avgRating: 4.4,
    difficulty: 3.3,
    workload: 3.2,
    description:
      "Introductory micro course covering supply & demand, consumer theory, market structures, and basic welfare analysis. Heavy on intuition, moderate math.",
    tags: ["core for econ", "good first econ", "graphs"],
    demandIndex: 0.82,
  },
  {
    id: "econ-10020",
    code: "ECON 10020",
    name: "Principles of Macroeconomics",
    department: "Economics",
    professorId: "baker",
    avgRating: 4.3,
    difficulty: 3.1,
    workload: 3.0,
    description:
      "Covers GDP, inflation, unemployment, fiscal and monetary policy with applications to real-world macro questions and current events.",
    tags: ["macro", "current events", "policy-focused"],
    demandIndex: 0.79,
  },
  {
    id: "econ-30120",
    code: "ECON 30120",
    name: "Intermediate Microeconomics",
    department: "Economics",
    professorId: "dunn",
    avgRating: 4.6,
    difficulty: 4.3,
    workload: 4.4,
    description:
      "Rigorous micro theory with calculus and intensive problem sets. Strong prep for grad school or RA work; expect weekly sets and proof-style questions.",
    tags: ["problem-set heavy", "good for grad school", "mathy"],
    demandIndex: 0.88,
  },
  {
    id: "acct-20100",
    code: "ACCT 20100",
    name: "Introduction to Accounting",
    department: "Accountancy",
    professorId: "oconnor",
    avgRating: 4.5,
    difficulty: 3.4,
    workload: 3.5,
    description:
      "Intro to financial accounting with emphasis on the income statement, balance sheet, and statement of cash flows. Lots of practice problems; very relevant for recruiting.",
    tags: ["recruiting relevant", "financial statements", "practice problems"],
    demandIndex: 0.90,
  },
  {
    id: "acct-30120",
    code: "ACCT 30120",
    name: "Intermediate Accounting I",
    department: "Accountancy",
    professorId: "williams",
    avgRating: 4.3,
    difficulty: 4.1,
    workload: 4.0,
    description:
      "First half of the intermediate sequence with deep dives into revenue recognition, inventory, and PPE. Technical but very structured.",
    tags: ["technical", "CPA prep", "detailed"],
    demandIndex: 0.76,
  },
  {
    id: "mark-20100",
    code: "MARK 20100",
    name: "Foundations of Marketing",
    department: "Marketing",
    professorId: "griffith",
    avgRating: 4.7,
    difficulty: 2.9,
    workload: 3.0,
    description:
      "Core marketing concepts (STP, 4Ps) delivered via lectures, quizzes, and team projects. Good balance between frameworks and real-world cases.",
    tags: ["team projects", "participation", "cases"],
    demandIndex: 0.85,
  },
  {
    id: "mark-30110",
    code: "MARK 30110",
    name: "Consumer Behavior",
    department: "Marketing",
    professorId: "lee",
    avgRating: 4.6,
    difficulty: 3.1,
    workload: 3.3,
    description:
      "Explores the psychology of consumption, decision-making, and persuasion with heavy emphasis on discussion and applied projects.",
    tags: ["discussion heavy", "readings", "behavioral"],
    demandIndex: 0.74,
  },
  {
    id: "fin-20150",
    code: "FIN 20150",
    name: "Introduction to Finance",
    department: "Finance",
    professorId: "smith",
    avgRating: 4.4,
    difficulty: 3.5,
    workload: 3.4,
    description:
      "Time value of money, valuation, risk/return, and capital markets. Strong link to internship recruiting and technical interviews.",
    tags: ["recruiting relevant", "time value of money", "problem sets"],
    demandIndex: 0.87,
  },
  {
    id: "fin-30150",
    code: "FIN 30150",
    name: "Corporate Finance",
    department: "Finance",
    professorId: "cheng",
    avgRating: 4.3,
    difficulty: 3.9,
    workload: 3.8,
    description:
      "Capital structure, capital budgeting, WACC, payout policy, and basic valuation. More quantitative; Excel-based assignments and case write-ups.",
    tags: ["WACC", "valuation", "excel"],
    demandIndex: 0.83,
  },
  {
    id: "theo-10010",
    code: "THEO 10010",
    name: "Foundations of Theology",
    department: "Theology",
    professorId: "baker",
    avgRating: 4.2,
    difficulty: 3.0,
    workload: 3.1,
    description:
      "Intro theological perspectives, scripture, and Catholic intellectual tradition. Reading and writing heavy, but exams are straightforward if you keep up.",
    tags: ["reading heavy", "essays", "discussion"],
    demandIndex: 0.7,
  },
];

// --------------------
// REVIEWS
// --------------------

export const reviews: Review[] = [
  {
    id: "r1",
    courseId: "econ-30120",
    professorId: "dunn",
    rating: 5,
    difficulty: 4,
    workload: 5,
    comment:
      "Hard but insanely fair. If you stay on top of the weekly problem sets, the exams feel very doable.",
    createdAt: "2024-04-15",
  },
  {
    id: "r2",
    courseId: "econ-30120",
    professorId: "dunn",
    rating: 4,
    difficulty: 5,
    workload: 5,
    comment:
      "One of the toughest classes I've taken here, but also one of the most rewarding. Great prep for grad school / RA roles.",
    createdAt: "2024-03-02",
  },
  {
    id: "r3",
    courseId: "econ-10010",
    professorId: "baker",
    rating: 5,
    difficulty: 3,
    workload: 3,
    comment:
      "Good first econ class. Lots of graphs, but he explains intuition really well and ties it to real examples.",
    createdAt: "2024-02-20",
  },
  {
    id: "r4",
    courseId: "econ-10020",
    professorId: "baker",
    rating: 4,
    difficulty: 3,
    workload: 3,
    comment:
      "Macro with plenty of discussion on current events. Exams are fair if you follow lecture and do the practice problems.",
    createdAt: "2024-03-10",
  },
  {
    id: "r5",
    courseId: "acct-20100",
    professorId: "oconnor",
    rating: 5,
    difficulty: 3,
    workload: 3,
    comment:
      "Explains accounting in a way that actually makes sense. Tons of practice questions that mirror the exam style.",
    createdAt: "2024-05-01",
  },
  {
    id: "r6",
    courseId: "acct-20100",
    professorId: "oconnor",
    rating: 4,
    difficulty: 3,
    workload: 3,
    comment:
      "Very organized and transparent about expectations. Weekly homework but nothing impossible.",
    createdAt: "2024-04-10",
  },
  {
    id: "r7",
    courseId: "acct-30120",
    professorId: "williams",
    rating: 4,
    difficulty: 4,
    workload: 4,
    comment:
      "Intermediate is dense. She moves fast but gives detailed examples in class and office hours are clutch.",
    createdAt: "2024-03-30",
  },
  {
    id: "r8",
    courseId: "mark-20100",
    professorId: "griffith",
    rating: 5,
    difficulty: 3,
    workload: 3,
    comment:
      "Probably my favorite class. Lectures are engaging, group projects feel meaningful, and grading is fair.",
    createdAt: "2024-03-28",
  },
  {
    id: "r9",
    courseId: "mark-20100",
    professorId: "griffith",
    rating: 4,
    difficulty: 2,
    workload: 3,
    comment:
      "Not a blow-off, but definitely manageable. Participation matters and the project teaches you a lot.",
    createdAt: "2024-02-25",
  },
  {
    id: "r10",
    courseId: "mark-30110",
    professorId: "lee",
    rating: 5,
    difficulty: 3,
    workload: 3,
    comment:
      "Consumer behavior is super interesting. Lots of readings but class discussions are actually fun.",
    createdAt: "2024-03-05",
  },
  {
    id: "r11",
    courseId: "fin-20150",
    professorId: "smith",
    rating: 5,
    difficulty: 3,
    workload: 3,
    comment:
      "Great intro to finance. Crystal clear explanation of TVM and bond/stock valuation. Very recruiting relevant.",
    createdAt: "2024-03-14",
  },
  {
    id: "r12",
    courseId: "fin-20150",
    professorId: "smith",
    rating: 4,
    difficulty: 3,
    workload: 3,
    comment:
      "You need to keep up with problem sets but if you do, the exams are super fair. Good prep for technicals.",
    createdAt: "2024-04-03",
  },
  {
    id: "r13",
    courseId: "fin-30150",
    professorId: "cheng",
    rating: 4,
    difficulty: 4,
    workload: 4,
    comment:
      "Challenging but in a good way. Lots of Excel and WACC/DCF work. Cold calls keep you on your toes.",
    createdAt: "2024-04-12",
  },
  {
    id: "r14",
    courseId: "theo-10010",
    professorId: "baker",
    rating: 4,
    difficulty: 3,
    workload: 3,
    comment:
      "Reading heavy but very fair. If you keep up with the readings, papers and exams are very manageable.",
    createdAt: "2024-02-18",
  },
];

// --------------------
// HELPERS
// --------------------

export function findCourseById(id: string | undefined) {
  if (!id) return undefined;
  return courses.find((c) => c.id === id);
}

export function findProfessorById(id: string | undefined) {
  if (!id) return undefined;
  return professors.find((p) => p.id === id);
}

export function getReviewsForCourse(courseId: string): Review[] {
  return reviews.filter((r) => r.courseId === courseId);
}

export function getReviewsForProfessor(professorId: string): Review[] {
  return reviews.filter((r) => r.professorId === professorId);
}
