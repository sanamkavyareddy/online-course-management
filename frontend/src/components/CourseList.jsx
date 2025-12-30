import api from "../api";

function CourseList({ courses, refreshCourses, selectCourse }) {
  const deleteCourse = async (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      await api.delete(`/courses/${id}`);
      refreshCourses();
    }
  };

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr style={{ backgroundColor: "#f3f4f6" }}>
          <th style={thStyle}>Course Code</th>
          <th style={thStyle}>Course Name</th>
          <th style={thStyle}>Category</th>
          <th style={thStyle}>Duration</th>
          <th style={thStyle}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {courses.map((course) => (
          <tr key={course._id}>
            <td style={tdStyle}>{course.courseCode}</td>
            <td style={tdStyle}>{course.courseName}</td>
            <td style={tdStyle}>{course.category}</td>
            <td style={tdStyle}>{course.duration}</td>
            <td style={tdStyle}>
              <button
                onClick={() => selectCourse(course)}
                style={{
                  background: "#22c55e",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  marginRight: "6px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => deleteCourse(course._id)}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle = {
  padding: "8px",
  border: "1px solid #ddd",
};

export default CourseList;
