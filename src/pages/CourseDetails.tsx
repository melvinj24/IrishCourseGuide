import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Course Details: {id}</h1>

      <p>Here we'll show:</p>
      <ul>
        <li>Course name</li>
        <li>Professor</li>
        <li>Workload score</li>
        <li>Difficulty</li>
        <li>RMP comments</li>
        <li>Courseicel charts</li>
      </ul>
    </div>
  );
}

export default CourseDetails;
