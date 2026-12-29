export default function Card() {
  const students = [
    { id: 1, name: "Ali", cgpa: 3.2 },
    { id: 2, name: "Sara", cgpa: 3.8 },
    { id: 3, name: "Hamza", cgpa: 3.6 }
  ];
  const eligible = students.filter(
    student => student.cgpa >= 3.5
  );


  return (
    <div>
      <h2>Eligible Students</h2>

      {eligible.map(student => (
        <p key={student.id}>
          {student.name} = {student.cgpa}
        </p>
      ))}
    </div>
  );
}