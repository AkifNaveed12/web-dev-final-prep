function StudentCard({ name, cgpa }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>CGPA: {cgpa}</p>
    </div>
  );
}

export default StudentCard