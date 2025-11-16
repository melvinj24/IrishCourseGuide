import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import Forum from "../components/Forum";
import {
  findCourseById,
  findProfessorById,
  getReviewsForCourse,
} from "../data/mockData";
import { summarizeCourseVibe, generateStudyPlan } from "../data/ai";
import { useState } from "react";

export default function CourseDetails() {
  const { id } = useParams();
  const course = findCourseById(id);
  const prof = course ? findProfessorById(course.professorId) : undefined;
  const courseReviews = course ? getReviewsForCourse(course.id) : [];

  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiPlan, setAiPlan] = useState<string | null>(null);

  if (!course) {
    return (
      <Layout>
        <p>Course not found.</p>
      </Layout>
    );
  }

  function handleSummarize() {
    const text = summarizeCourseVibe(course, courseReviews);
    setAiSummary(text);
  }

  function handleStudyPlan() {
    const text = generateStudyPlan(course, courseReviews);
    setAiPlan(text);
  }

  return (
    <Layout>
      <section>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
              {course.code} · {course.department}
            </div>
            <h1 style={{ marginTop: "0.25rem" }}>{course.name}</h1>
            {prof && (
              <div style={{ marginTop: "0.25rem", fontSize: "0.95rem" }}>
                Taught by{" "}
                <a href={`/professor/${prof.id}`} style={{ color: "#2563eb" }}>
                  {prof.name}
                </a>
              </div>
            )}
          </div>
          <div style={{ textAlign: "right", fontSize: "0.9rem" }}>
            <div>Overall: {course.avgRating.toFixed(1)} / 5</div>
            <div>Difficulty: {course.difficulty.toFixed(1)} / 5</div>
            <div>Workload: {course.workload.toFixed(1)} / 5</div>
            {course.demandIndex !== undefined && (
              <div>Demand index: {course.demandIndex.toFixed(2)}</div>
            )}
          </div>
        </div>

        <p style={{ marginTop: "0.75rem", color: "#4b5563" }}>
          {course.description}
        </p>

        <div style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}>
          {course.tags.map((t) => (
            <span
              key={t}
              style={{
                display: "inline-block",
                padding: "0.15rem 0.5rem",
                borderRadius: "999px",
                border: "1px solid #e5e7eb",
                marginRight: "0.35rem",
                marginTop: "0.25rem",
                background: "#f9fafb",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* AI Insights panel */}
      <section
        style={{
          marginTop: "1.5rem",
          padding: "1rem 1.25rem",
          borderRadius: "0.75rem",
          border: "1px solid #e5e7eb",
          background: "#f9fafb",
        }}
      >
        <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
          AI insights for this course
        </h2>
        <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
          These insights are generated from course metadata, tags, and past
          student reviews.
        </p>

        <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
          <button
            onClick={handleSummarize}
            style={{
              padding: "0.4rem 0.8rem",
              borderRadius: "999px",
              border: "none",
              background: "#2563eb",
              color: "white",
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            Summarize the vibe
          </button>
          <button
            onClick={handleStudyPlan}
            style={{
              padding: "0.4rem 0.8rem",
              borderRadius: "999px",
              border: "1px solid #d1d5db",
              background: "white",
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            Generate a study plan
          </button>
        </div>

        {aiSummary && (
          <div
            style={{
              marginTop: "0.75rem",
              fontSize: "0.9rem",
              whiteSpace: "pre-wrap",
            }}
          >
            <strong>Vibe summary:</strong> {aiSummary}
          </div>
        )}

        {aiPlan && (
          <div
            style={{
              marginTop: "0.75rem",
              fontSize: "0.9rem",
              whiteSpace: "pre-wrap",
            }}
          >
            <strong>Suggested study plan:</strong>
            <br />
            {aiPlan}
          </div>
        )}
      </section>

      {/* Reviews list */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Student reviews</h2>
        {courseReviews.length === 0 ? (
          <p style={{ fontSize: "0.9rem", color: "#6b7280" }}>
            No reviews captured yet for this course.
          </p>
        ) : (
          <ul style={{ marginTop: "0.5rem" }}>
            {courseReviews.map((r) => (
              <li
                key={r.id}
                style={{
                  marginBottom: "0.75rem",
                  paddingBottom: "0.5rem",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                  Rating {r.rating}/5 · Difficulty {r.difficulty}/5 · Workload{" "}
                  {r.workload}/5 · {r.createdAt}
                </div>
                <div style={{ marginTop: "0.2rem" }}>{r.comment}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Forum courseId={course.id} courseName={course.name} />
    </Layout>
  );
}
