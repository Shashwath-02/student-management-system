import React, { useState } from "react";
import API from "../api";

export default function StudentForm({ onSaved }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [profilePic, setProfilePic] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("age", formData.age);
    data.append("course", formData.course);
    if (profilePic) data.append("profilePic", profilePic);

    try {
      await API.post("/students", data);
      alert("Student added!");
      onSaved();
      setFormData({ name: "", email: "", age: "", course: "" });
      setProfilePic(null);
    } catch (err) {
      console.error(err);
      alert("Failed to save student.");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
        />

        <input
          type="file"
          onChange={(e) => setProfilePic(e.target.files[0])}
        />

        <button type="submit">Save Student</button>
      </form>
    </div>
  );
}

