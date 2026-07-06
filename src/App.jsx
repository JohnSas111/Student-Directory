import { useState } from "react";
import StudentCounter from "./components/StudentCounter";
import RegistrationForm from "./components/RegistrationForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app">
      <h1>Student Directory</h1>
      <p className="subtitle">Register, view, and manage student records.</p>

      <StudentCounter count={students.length} />

      <RegistrationForm onAddStudent={addStudent} />

      <h2>Registered Students</h2>
      <StudentList students={students} onDelete={deleteStudent} />
    </div>
  );
}

export default App;