import { useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";
import { findProfessorById, courses } from "../data/mockData";

export default function ProfessorDetails() {
  const { id } = useParams();
  const prof = findProfessorById(id);

  if (!prof) {
    return (
      <Layout>
        <p>Professor not found.</p>
      </Layout>
    );
  }

  const taughtCourses = courses.filter((c) => c.professorId === prof.id);

  return (
    <Layout>
      <section>
        <h1>{prof.name}</h1>
        <p style={{ color: "#4b5563" }}>{prof.department}</p>

        <div style={{ marginTop: "0.75rem" }}>
          <div>RMP Rating: {prof.rmpRating.toFixed(1)}</div>
          <div>RMP Difficulty: {prof.rmpDifficulty.toFixed(1)}</div>
          <div>Would take again: {prof.wouldTakeAgain}%</div>
        </div>

        <div style={{ marginTop: "0.75rem" }}>
          {prof.rmpTags.map((tag) => (
            <span
              key={tag}
              style={{
                display: "inline-block",
                padding: "0.15rem 0.5rem",
                borderRadius: "999px",
                border: "1px solid #e5e7eb",
                marginRight: "0.35rem",
                marginTop: "0.25rem",
                background: "#eff6ff",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h2 style={{ marginTop: "1.5rem" }}>Courses taught</h2>
        <ul style={{ marginTop: "0.5rem" }}>
          {taughtCourses.map((c) => (
            <li key={c.id}>
              <Link to={`/course/${c.id}`}>{c.code + " · " + c.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
