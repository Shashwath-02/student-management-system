import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:4000/api/students";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setStudents(students.filter((student) => student._id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  return (
    <div className="list-container">
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        students.map((student) => (
          <div className="student-card" key={student._id}>
            
            <img
              src={`http://localhost:4000/uploads/${student.profilePic}`}
              alt="Profile"
              className="student-image"
            />

            <div className="student-details">
              <p><strong>Name:</strong> {student.name}</p>
              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Age:</strong> {student.age}</p>
              <p><strong>Course:</strong> {student.course}</p>
            </div>

            <button
              className="delete-btn"
              onClick={() => handleDelete(student._id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentList;
