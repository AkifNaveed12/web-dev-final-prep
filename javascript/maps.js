const marks = [35, 70, 90];

const updated = marks.map(mark => mark + 5);

console.log(updated);

const Marks = [35, 70, 90];

const passed = Marks.filter(mark => mark >= 50);

console.log(passed);

const students = [
    { name: "Ali", cgpa: 3.2 },
    { name: "Sara", cgpa: 3.8 },
    { name: "Hamza", cgpa: 3.6 }
];
const names = students.map(s => s.name);
console.log(names)

const gpa = students.filter(s => s.cgpa > 3.5);
console.log(gpa)

const find = students.find(s => s.name === "Hamza");
console.log(find)