import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="app-container">
      <h1>Student Management System</h1>
      <StudentForm onSaved={() => setRefresh(!refresh)} />
      <StudentList refresh={refresh} />
    </div>
  );
}

