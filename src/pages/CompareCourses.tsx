import { useState } from "react";
import Layout from "../components/Layout";
import { courses } from "../data/mockData";
import { rateSchedule } from "../data/ai";

export default function CompareCourses() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [scheduleAnalysis, setScheduleAnalysis] = useState<string | null>(null);

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setScheduleAnalysis(null); // reset analysis when selection changes
  }

  const selectedCourses = courses.filter((c) => selectedIds.includes(c.id));

  function handleAnalyze() {
    const text = rateSchedule(selectedCourses);
    setScheduleAnalysis(text);
  }

  return (
    <Layout>
      <section>
        <h1>Compare Courses</h1>
        <p style={{ marginTop: "0.25rem", color: "#4b5563" }}>
          Quickly compare difficulty, workload, and vibes for a few options
          you’re considering.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginTop: "0.75rem",
          }}
        >
          {courses.map((c) => (
            <button
              key={c.id}
              onClick={() => toggle(c.id)}
              style={{
                padding: "0.25rem 0.7rem",
                borderRadius: "999px",
                border: selectedIds.includes(c.id)
                  ? "1px solid #2563eb"
                  : "1px solid #d1d5db",
                background: selectedIds.includes(c.id) ? "#eff6ff" : "white",
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              {c.code}
            </button>
          ))}
        </div>

        {selectedCourses.length > 0 && (
          <>
            <table
              style={{
                width: "100%",
                marginTop: "1rem",
                borderCollapse: "collapse",
                fontSize: "0.9rem",
              }}
            >
              <thead>
                <tr>
                  <th align="left">Course</th>
                  <th align="left">Department</th>
                  <th>Overall</th>
                  <th>Difficulty</th>
                  <th>Workload</th>
                </tr>
              </thead>
              <tbody>
                {selectedCourses.map((c) => (
                  <tr key={c.id}>
                    <td style={{ padding: "0.35rem 0" }}>
                      {c.code} · {c.name}
                    </td>
                    <td>{c.department}</td>
                    <td align="center">{c.avgRating.toFixed(1)}</td>
                    <td align="center">{c.difficulty.toFixed(1)}</td>
                    <td align="center">{c.workload.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: "1rem" }}>
              <button
                onClick={handleAnalyze}
                style={{
                  padding: "0.4rem 0.9rem",
                  borderRadius: "999px",
                  border: "none",
                  background: "#2563eb",
                  color: "white",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                Let AI rate this schedule
              </button>
            </div>

            {scheduleAnalysis && (
              <div
                style={{
                  marginTop: "0.75rem",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  background: "#f9fafb",
                  fontSize: "0.9rem",
                  whiteSpace: "pre-wrap",
                }}
              >
                {scheduleAnalysis}
              </div>
            )}
          </>
        )}
      </section>
    </Layout>
  );
}
