import { useState } from "react";

function Student() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setStudents([...students, { name, email }]);

    setName("");
    setEmail("");
    setError("");
  }

  return (
    <div>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <h2>Student List</h2>

      {students.map((student, index) => (
        <p key={index}>
          {student.name} - {student.email}
        </p>
      ))}
    </div>
  );
}

export default Student;