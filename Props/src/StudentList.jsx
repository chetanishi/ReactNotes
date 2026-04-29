

function StudentList({ students }) {
  return (
    <div>
      <h2>Students</h2>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} — Age: {s.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
