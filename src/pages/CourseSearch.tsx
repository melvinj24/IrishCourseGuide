import { useState, useMemo } from "react";
import Layout from "../components/Layout";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/mockData";
import { loadProfile } from "../data/profile";
import "./CourseSearch.css";

export default function CourseSearch() {
  const profile = loadProfile();

  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<"ALL" | string>("ALL");
  const [maxDifficulty, setMaxDifficulty] = useState(5);

  const departments = useMemo(
    () => Array.from(new Set(courses.map((c) => c.department))).sort(),
    []
  );

  const filteredCourses = useMemo(
    () =>
      courses.filter((c) => {
        const matchesQuery =
          query.trim() === "" ||
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.code.toLowerCase().includes(query.toLowerCase());

        const matchesDept = department === "ALL" || c.department === department;

        const matchesDifficulty = c.difficulty <= maxDifficulty;

        // simple personalization: user’s preference matters
        const matchesPreference =
          c.difficulty <= profile.difficultyPreference + 1;

        return matchesQuery && matchesDept && matchesDifficulty && matchesPreference;
      }),
    [query, department, maxDifficulty, profile]
  );

  return (
    <Layout>
      <section className="hero">
        <h1>RateMyCourse ND</h1>
        <p>
          One place for Notre Dame students to see Coursicle demand, RateMyProf
          vibes, and ND course data — personalized to YOU.
        </p>

        <div className="profile-bar">
          Your profile: {profile.major}, {profile.year},{" "}
          Difficulty pref {profile.difficultyPreference}/5, Workload tolerance{" "}
          {profile.workloadTolerance}/5
        </div>

        <div className="search-row">
          <input
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses or professors..."
          />

          <select
            className="filter-select"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="ALL">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <div className="difficulty-filter">
            <label>Max difficulty: {maxDifficulty.toFixed(1)}</label>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={maxDifficulty}
              onChange={(e) => setMaxDifficulty(Number(e.target.value))}
            />
          </div>
        </div>
      </section>

      <section className="results">
        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            No courses match your filters and profile preferences.
          </div>
        ) : (
          filteredCourses.map((c) => <CourseCard key={c.id} course={c} />)
        )}
      </section>
    </Layout>
  );
}
