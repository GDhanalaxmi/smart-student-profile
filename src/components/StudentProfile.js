import React from "react";

const StudentProfile = ({ student, onEdit }) => {
  return (
    <div className="card">
      <h2>Student Profile</h2>
      <p><b>Name:</b> {student.name}</p>
      <p><b>Age:</b> {student.age}</p>
      <p><b>Course:</b> {student.course}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Address:</b> {student.address}</p>

      <button onClick={onEdit}>Edit</button>
    </div>
  );
};

export default StudentProfile;