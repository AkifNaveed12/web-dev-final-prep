import { useState } from "react";

export default function ObjectUpdate() {
  const [student, setStudent] = useState({
    name: "Ali",
    semester: 5
  });

  function promoteStudent() {
    setStudent(prev => ({
      ...prev,
      semester: prev.semester + 1
    }));
  }

  return (
    <>
      <h2>{student.name}</h2>
      <p>Semester: {student.semester}</p>

      <button onClick={promoteStudent}>
        Promote
      </button>
    </>
  );
}