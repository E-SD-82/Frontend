import Card from "../components/Card";

function Students({students}) {
  return (
    <div>
      <h2>Our Students</h2>
      {students
        .filter((student) => student.isStudent === true)
        .map((student) => (
          <Card key={student.id} student={student} />
        ))}
    </div>
  );
}

export default Students;
