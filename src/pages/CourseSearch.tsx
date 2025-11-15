import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function CourseSearch() {
  const [query, setQuery] = useState("");
  const [courses, setCourses] = useState([]);

  // TODO: Replace with Foundry Object API calls
  async function searchCourses() {
    if (query.length < 2) {
      setCourses([]);
      return;
    }

    // TEMP MOCK — we'll integrate Foundry data next
    const mockResults = [
      { id: "econ-30120", name: "Intermediate Microeconomics", professor: "Dunn" },
      { id: "acct-20100", name: "Intro to Accounting", professor: "O'Connor" },
    ].filter(c => c.name.toLowerCase().includes(query.toLowerCase()));

    setCourses(mockResults);
  }

  useEffect(() => {
    searchCourses();
  }, [query]);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>RateMyCourse ND</h1>
      <p>Search across Courseicel, RMP, and ND data sources</p>

      <input
        style={{ padding: "0.5rem", width: "300px", marginTop: "1rem" }}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search courses or professors..."
      />

      <ul style={{ marginTop: "1rem" }}>
        {courses.map((c) => (
          <li key={c.id}>
            <Link to={`/course/${c.id}`}>
              {c.name} — {c.professor}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseSearch;
