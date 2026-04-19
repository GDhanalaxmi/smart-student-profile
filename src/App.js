import React, { useState } from "react";
import StudentProfile from "./components/StudentProfile";
import EditStudentForm from "./components/EditStudentForm";
import defaultStudent from "./data/defaultStudent";
import "./styles.css";

function App() {
  const [student, setStudent] = useState(defaultStudent);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (updatedStudent) => {
    setStudent(updatedStudent);
    setIsEditing(false);
  };

  return (
    <div className="container">
      {isEditing ? (
        <EditStudentForm
          student={student}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <StudentProfile
          student={student}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </div>
  );
}

export default App;