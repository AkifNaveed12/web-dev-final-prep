export default function CRUD(){

    const [students, setStudents] = useState([
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" }
]);
//create
function addStudent() {
  const newStudent = {
    id: 3,
    name: "Hamza"
  };

  setStudents(prev => [
    ...prev,
    newStudent
  ]);
}
// read
function readStudent(){
    students.map(student => (
    <p key={student.id}>
        {student.name}
    </p>
))
}


//update
function updateStudent(id, newName) {
  setStudents(prev =>
    prev.map(student =>
      student.id === id
        ? { ...student, name: newName }
        : student
    )
  );
}

//delete
function deleteStudent(id) {
  setStudents(prev =>
    prev.filter(student => student.id !== id)
  );
}
 return (
    <>
    <button onClick={() =>addStudent()}>Create</button>
    <button onClick={()=>updateStudent(1, "Akif")}>Update</button>
    <button onClick={()=> readStudent()}>Read</button>
    <button onClick={() => deleteStudent(2)}>Delete</button>
    </>
 );
}