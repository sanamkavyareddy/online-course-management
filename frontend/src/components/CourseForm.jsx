import { useEffect, useState } from "react";
import api from "../api";

function CourseForm({ refreshCourses, selectedCourse, clearSelection }) {
  const [course, setCourse] = useState({
    courseCode: "",
    courseName: "",
    category: "",
    duration: "",
  });

  useEffect(() => {
    if (selectedCourse) {
      setCourse(selectedCourse);
    }
  }, [selectedCourse]);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedCourse) {
      await api.put(`/courses/${selectedCourse._id}`, course);
      clearSelection();
    } else {
      await api.post("/courses", course);
    }

    setCourse({
      courseCode: "",
      courseName: "",
      category: "",
      duration: "",
    });

    refreshCourses();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{selectedCourse ? "Update Course" : "Add Course"}</h3>

      <input
        name="courseCode"
        placeholder="Course Code"
        value={course.courseCode}
        onChange={handleChange}
        required
      />

      <input
        name="courseName"
        placeholder="Course Name"
        value={course.courseName}
        onChange={handleChange}
        required
      />

      <input
        name="category"
        placeholder="Category"
        value={course.category}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="duration"
        placeholder="Duration (hours)"
        value={course.duration}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {selectedCourse ? "Update Course" : "Add Course"}
      </button>
    </form>
  );
}

export default CourseForm;
