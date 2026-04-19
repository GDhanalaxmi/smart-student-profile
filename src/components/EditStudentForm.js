import React, { useState } from "react";

const EditStudentForm = ({ student, onSave, onCancel }) => {
  const [formData, setFormData] = useState(student);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="card">
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
        <input name="age" value={formData.age} onChange={handleChange} placeholder="Age" />
        <input name="course" value={formData.course} onChange={handleChange} placeholder="Course" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
        <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" />

        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
};

export default EditStudentForm;