import { Course } from "../models/Course.js";
import { Student } from "../models/Student.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getStudents = asyncHandler(async (_req, res) => {
  const students = await Student.find()
    .populate("course", "title code credits")
    .populate("courses", "title code credits")
    .sort({ createdAt: -1 });
  res.json(students);
});

export const createStudent = asyncHandler(async (req, res) => {
  const { course = null, courses = [], ...studentData } = req.body;
  const student = await Student.create({ ...studentData, course, courses });

  if (course) {
    await Course.findByIdAndUpdate(course, { $addToSet: { students: student._id } });
  }

  if (courses.length) {
    await Course.updateMany({ _id: { $in: courses } }, { $addToSet: { students: student._id } });
  }

  res.status(201).json(await student.populate("course", "title code credits"));
});

export const updateStudent = asyncHandler(async (req, res) => {
  const { course = null, courses = [], ...studentData } = req.body;
  const student = await Student.findById(req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const previousCourse = student.course?.toString();
  const previousCourses = student.courses.map((id) => id.toString());
  Object.assign(student, studentData, { course, courses });
  await student.save();

  if (previousCourse && previousCourse !== course) {
    await Course.findByIdAndUpdate(previousCourse, { $pull: { students: student._id } });
  }

  if (course) {
    await Course.findByIdAndUpdate(course, { $addToSet: { students: student._id } });
  }

  const nextCourses = courses.map((id) => id.toString());
  const removedCourses = previousCourses.filter((id) => !nextCourses.includes(id));

  await Course.updateMany({ _id: { $in: removedCourses } }, { $pull: { students: student._id } });
  await Course.updateMany({ _id: { $in: nextCourses } }, { $addToSet: { students: student._id } });

  res.json(await student.populate("course", "title code credits"));
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  await Course.updateMany({ students: student._id }, { $pull: { students: student._id } });
  res.json({ message: "Student deleted" });
});
