import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, GraduationCap, Plus, RefreshCw, Trash2, UserRound } from "lucide-react";
import { api } from "./api";

const emptyCourse = { title: "", code: "", credits: 3 };
const emptyStudent = { name: "", email: "", major: "", year: "Freshman", course: "" };
const years = ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"];

export default function App() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [status, setStatus] = useState({ type: "info", message: "Create a course first, then add students to it." });
  const [loading, setLoading] = useState(false);
  const [savingCourse, setSavingCourse] = useState(false);
  const [savingStudent, setSavingStudent] = useState(false);

  const assignedStudents = useMemo(
    () => students.filter((student) => student.course).length,
    [students]
  );

  async function loadData() {
    setLoading(true);
    try {
      const [studentData, courseData] = await Promise.all([api.getStudents(), api.getCourses()]);
      setStudents(studentData);
      setCourses(courseData);
      setStatus({ type: "success", message: "Data loaded successfully." });
    } catch {
      setStatus({ type: "error", message: "Failed to fetch. Start backend with npm start on port 5000." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createCourse(event) {
    event.preventDefault();
    setSavingCourse(true);
    try {
      await api.createCourse({
        ...courseForm,
        instructor: "Not Provided"
      });
      setCourseForm(emptyCourse);
      setStatus({ type: "success", message: "Course created." });
      await loadData();
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSavingCourse(false);
    }
  }

  async function createStudent(event) {
    event.preventDefault();
    setSavingStudent(true);
    try {
      await api.createStudent({
        ...studentForm,
        course: studentForm.course || null,
        rollNumber: `ROLL-${Date.now()}`,
        profile: {
          advisor: "Not Provided",
          notes: "Basic student profile"
        },
        courses: []
      });
      setStudentForm(emptyStudent);
      setStatus({ type: "success", message: "Student created." });
      await loadData();
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSavingStudent(false);
    }
  }

  async function deleteStudent(id) {
    await api.deleteStudent(id);
    await loadData();
  }

  async function deleteCourse(id) {
    await api.deleteCourse(id);
    await loadData();
  }

  return (
    <main className="app-shell">
      <section className="hero basic-hero">
        <div>
          <p className="eyebrow"><GraduationCap size={16} /> Assignment 30</p>
          <h1>Student Course CRUD</h1>
          <p className="hero-copy">Basic React, Node, Express, and MongoDB app. This screen uses one-to-many: one course can have many students.</p>
        </div>
        <button className="icon-button refresh-button" onClick={loadData} title="Refresh" type="button">
          <RefreshCw size={18} />
        </button>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <UserRound size={22} />
          <span>Students</span>
          <strong>{students.length}</strong>
        </article>
        <article className="stat-card">
          <BookOpen size={22} />
          <span>Courses</span>
          <strong>{courses.length}</strong>
        </article>
        <article className="stat-card">
          <CheckCircle2 size={22} />
          <span>Assigned</span>
          <strong>{assignedStudents}</strong>
        </article>
      </section>

      <div className={`status ${status.type}`}>
        <CheckCircle2 size={18} />
        <span>{loading ? "Loading..." : status.message}</span>
      </div>

      <section className="workspace-grid">
        <form className="panel form-panel" onSubmit={createStudent}>
          <div className="panel-title">
            <UserRound size={22} />
            <div>
              <h2>Add Student</h2>
              <p>One-to-Many: many students can select the same course.</p>
            </div>
          </div>

          <label>
            Name
            <input required value={studentForm.name} onChange={(event) => setStudentForm({ ...studentForm, name: event.target.value })} placeholder="Enter your name" />
          </label>
          <label>
            Email
            <input required type="email" value={studentForm.email} onChange={(event) => setStudentForm({ ...studentForm, email: event.target.value })} placeholder="Enter your email" />
          </label>
          <div className="split">
            <label>
              Major
              <input required value={studentForm.major} onChange={(event) => setStudentForm({ ...studentForm, major: event.target.value })} placeholder="Enter major" />
            </label>
            <label>
              Year
              <select value={studentForm.year} onChange={(event) => setStudentForm({ ...studentForm, year: event.target.value })}>
                {years.map((year) => <option key={year}>{year}</option>)}
              </select>
            </label>
          </div>
          <label>
            Course
            <select value={studentForm.course} onChange={(event) => setStudentForm({ ...studentForm, course: event.target.value })}>
              <option value="">Select course</option>
              {courses.map((course) => <option key={course._id} value={course._id}>{course.title}</option>)}
            </select>
          </label>

          <button className="primary-action" disabled={savingStudent} type="submit">
            <Plus size={18} />
            {savingStudent ? "Creating student..." : "Create student"}
          </button>
        </form>

        <form className="panel form-panel" onSubmit={createCourse}>
          <div className="panel-title">
            <BookOpen size={22} />
            <div>
              <h2>Add Course</h2>
              <p>One-to-Many: this course can be assigned to many students.</p>
            </div>
          </div>

          <label>
            Course name
            <input required value={courseForm.title} onChange={(event) => setCourseForm({ ...courseForm, title: event.target.value })} placeholder="Enter course name" />
          </label>
          <label>
            Course code
            <input required value={courseForm.code} onChange={(event) => setCourseForm({ ...courseForm, code: event.target.value })} placeholder="Enter course code" />
          </label>
          <label>
            Credits
            <input min="1" max="6" required type="number" value={courseForm.credits} onChange={(event) => setCourseForm({ ...courseForm, credits: Number(event.target.value) })} placeholder="Enter credits" />
          </label>

          <button className="primary-action secondary" disabled={savingCourse} type="submit">
            <Plus size={18} />
            {savingCourse ? "Creating course..." : "Create course"}
          </button>
        </form>
      </section>

      <section className="relationship-note">
        <h2>Relationships Used</h2>
        <p><strong>One-to-Many:</strong> one course can have many students. This app uses this relationship.</p>
        <p><strong>Many-to-Many:</strong> one student can have many courses and one course can have many students. That is not used in this basic version.</p>
      </section>

      <section className="records-grid">
        <div className="records-column">
          <h2>Students</h2>
          {students.length === 0 && <p className="muted">No students yet.</p>}
          {students.map((student) => (
            <article className="record-card" key={student._id}>
              <div>
                <h3>{student.name}</h3>
                <p>{student.email}</p>
                <p>{student.major} - {student.year}</p>
                <p>Course: {student.course ? student.course.title : "Not selected"}</p>
              </div>
              <div className="actions">
                <button className="danger" onClick={() => deleteStudent(student._id)} type="button"><Trash2 size={16} /> Delete</button>
              </div>
            </article>
          ))}
        </div>

        <div className="records-column">
          <h2>Courses</h2>
          {courses.length === 0 && <p className="muted">No courses yet.</p>}
          {courses.map((course) => (
            <article className="record-card" key={course._id}>
              <div>
                <h3>{course.title}</h3>
                <p>Code: {course.code}</p>
                <p>Credits: {course.credits}</p>
                <p>Students: {course.students?.length || 0}</p>
              </div>
              <div className="actions">
                <button className="danger" onClick={() => deleteCourse(course._id)} type="button"><Trash2 size={16} /> Delete</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
