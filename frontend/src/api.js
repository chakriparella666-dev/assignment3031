const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}

export const api = {
  getStudents: () => request("/students"),
  createStudent: (student) => request("/students", { method: "POST", body: JSON.stringify(student) }),
  updateStudent: (id, student) => request(`/students/${id}`, { method: "PUT", body: JSON.stringify(student) }),
  deleteStudent: (id) => request(`/students/${id}`, { method: "DELETE" }),
  getCourses: () => request("/courses"),
  createCourse: (course) => request("/courses", { method: "POST", body: JSON.stringify(course) }),
  updateCourse: (id, course) => request(`/courses/${id}`, { method: "PUT", body: JSON.stringify(course) }),
  deleteCourse: (id) => request(`/courses/${id}`, { method: "DELETE" })
};
