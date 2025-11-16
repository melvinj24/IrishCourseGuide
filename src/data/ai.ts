// src/data/ai.ts
import type { Course, Review } from "./mockData";

function avg(nums: number[]): number {
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

// Simple heuristic-based "AI" summarizer.
// In a real Foundry deployment, this would call AIP / an LLM with the course + reviews.
export function summarizeCourseVibe(course: Course, reviews: Review[]): string {
  const ratings = reviews.map((r) => r.rating);
  const difficulties = reviews.map((r) => r.difficulty);
  const workloads = reviews.map((r) => r.workload);

  const avgRating = ratings.length ? avg(ratings) : course.avgRating;
  const avgDiff = difficulties.length ? avg(difficulties) : course.difficulty;
  const avgWork = workloads.length ? avg(workloads) : course.workload;

  const difficultyLabel =
    avgDiff >= 4 ? "challenging" : avgDiff >= 3 ? "moderately rigorous" : "on the easier side";
  const workloadLabel =
    avgWork >= 4 ? "heavy weekly workload" : avgWork >= 3 ? "steady weekly work" : "lighter weekly workload";

  const demandLabel =
    course.demandIndex && course.demandIndex >= 0.85
      ? "high student demand and tends to fill quickly"
      : course.demandIndex && course.demandIndex >= 0.7
      ? "solid demand and usually fills"
      : "more niche enrollment patterns";

  return [
    `This class is generally rated around ${avgRating.toFixed(1)}/5 and is perceived as ${difficultyLabel} with a ${workloadLabel}.`,
    `Based on demand signals, it has ${demandLabel}.`,
    `Students describe it as: ${course.tags.slice(0, 3).join(", ")}.`,
  ].join(" ");
}

// Generates a simple weekly study plan outline for the course.
export function generateStudyPlan(course: Course, reviews: Review[]): string {
  const avgDiff = reviews.length ? avg(reviews.map((r) => r.difficulty)) : course.difficulty;
  const avgWork = reviews.length ? avg(reviews.map((r) => r.workload)) : course.workload;

  const hours = Math.round(2 + avgDiff + avgWork); // rough heuristic

  return [
    `Plan to spend about ${hours} hours per week on ${course.code} (${course.name}).`,
    `• Early in the week: skim lecture notes and flag any confusing concepts.`,
    `• Mid-week: dedicate 1–2 focused blocks to problem sets / prep (especially before recitations or sections).`,
    `• End of the week: do a quick consolidation pass and write down 3–5 key takeaways from that week.`,
    `Around exams, increase to ${hours + 2}–${hours + 3} hours with 1 practice set or outline per day.`,
  ].join("\n");
}

// Rate a schedule made of multiple courses.
export function rateSchedule(courses: Course[]): string {
  if (!courses.length) {
    return "No courses selected yet. Pick a few courses to get a schedule assessment.";
  }

  const avgRating = avg(courses.map((c) => c.avgRating));
  const avgDiff = avg(courses.map((c) => c.difficulty));
  const avgWork = avg(courses.map((c) => c.workload));

  const riskLabel =
    avgDiff >= 4 && avgWork >= 4
      ? "very intense and will demand strong time management."
      : avgDiff >= 3.5 || avgWork >= 3.5
      ? "rigorous but manageable if you stay organized."
      : "relatively balanced and manageable for most students.";

  const recruitingFriendly =
    courses.some((c) => c.tags.includes("recruiting relevant")) ||
    courses.some((c) => /finance|accounting|econ/i.test(c.department));

  return [
    `This schedule has an average perceived difficulty of ${avgDiff.toFixed(
      1
    )}/5 and an average workload of ${avgWork.toFixed(1)}/5.`,
    `Overall, it looks ${riskLabel}`,
    recruitingFriendly
      ? "It also appears recruiting-friendly with at least one course that directly supports internships or technical interviews."
      : "It leans more toward exploratory/academic courses rather than explicitly recruiting-focused ones.",
  ].join(" ");
}
