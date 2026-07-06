import { useState } from "react";

function RegistrationForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !age.trim() || !course.trim()) {
      alert("Please fill in all fields.");
      return;
    }
    onAddStudent({ id: Date.now(), name, age, course });
    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <div className="card">
      <h2>Registration Form</h2>
      <div className="form-row">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
      </div>
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
}

export default RegistrationForm;