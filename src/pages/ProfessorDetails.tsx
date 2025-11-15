import { useParams } from "react-router-dom";

function ProfessorDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Professor: {id}</h1>
      <p>Show:</p>
      <ul>
        <li>RMP Rating</li>
        <li>Teaching style</li>
        <li>Comments</li>
        <li>Avg Difficulty</li>
      </ul>
    </div>
  );
}

export default ProfessorDetails;
