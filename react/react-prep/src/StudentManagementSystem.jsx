import { useState } from "react";

export default function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function addStudent(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    const newStudent = {
      id: crypto.randomUUID(),
      name: name.trim()
    };

    setStudents(prev => [
      ...prev,
      newStudent
    ]);

    setName("");
    setError("");
  }

  function deleteStudent(id) {
    setStudents(prev =>
      prev.filter(s => s.id !== id)
    );
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>

        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter student name"
        />

        {error && <p>{error}</p>}

        <button type="submit">
          Add Student
        </button>

      </form>

      {students.length === 0 && (
        <p>No students available</p>
      )}

      {students.map(student => (
        <div key={student.id}>

          <p>{student.name}</p>

          <button
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}