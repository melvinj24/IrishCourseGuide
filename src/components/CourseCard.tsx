import { Link } from "react-router-dom";
import { Course, professors, findProfessorById } from "../data/mockData";
import "./CourseCard.css";

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  const prof = findProfessorById(course.professorId);
  return (
    <div className="course-card">
      <div className="course-card-header">
        <div>
          <div className="course-code">{course.code}</div>
          <div className="course-name">{course.name}</div>
          <div className="course-prof">
            {prof ? (
              <Link to={`/professor/${prof.id}`}>{prof.name}</Link>
            ) : (
              "Professor TBD"
            )}
          </div>
        </div>
        <div className="course-scores">
          <div>
            <span className="score-label">Overall</span>
            <span className="score-value">{course.avgRating.toFixed(1)}</span>
          </div>
          <div>
            <span className="score-label">Difficulty</span>
            <span className="score-value">{course.difficulty.toFixed(1)}</span>
          </div>
          <div>
            <span className="score-label">Workload</span>
            <span className="score-value">{course.workload.toFixed(1)}</span>
          </div>
        </div>
      </div>
      <p className="course-description">{course.description}</p>
      <div className="course-footer">
        <div className="course-tags">
          {course.tags.map((t) => (
            <span key={t} className="tag-pill">
              {t}
            </span>
          ))}
        </div>
        <div className="course-actions">
          <Link to={`/course/${course.id}`} className="btn-secondary">
            View insights
          </Link>
        </div>
      </div>
    </div>
  );
}
