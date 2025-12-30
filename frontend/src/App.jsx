import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const loadCourses = async () => {
    const response = await api.get("/courses");
    setCourses(response.data);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <>
      <h2>Online Course Management System</h2>

      <CourseForm
        refreshCourses={loadCourses}
        selectedCourse={selectedCourse}
        clearSelection={() => setSelectedCourse(null)}
      />

      <CourseList
        courses={courses}
        refreshCourses={loadCourses}
        selectCourse={setSelectedCourse}
      />
    </>
  );
}

export default App;
