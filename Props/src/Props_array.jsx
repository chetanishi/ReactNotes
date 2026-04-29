import StudentList from "./StudentList";

function App1() {
  const students = [
    { id: 1, name: "Chetan", age: 21 },
    { id: 2, name: "Raj", age: 22 },
    { id: 3, name: "Aman", age: 20 },
  ];

  return (
    <div>
      <h1>Props with Array Example</h1>

      <StudentList students={students} />
    </div>
  );
}

export default App1;