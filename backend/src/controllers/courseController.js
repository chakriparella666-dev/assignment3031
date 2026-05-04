import { Course } from "../models/Course.js";
import { Student } from "../models/Student.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCourses = asyncHandler(async (_req, res) => {
  const courses = await Course.find().populate("students", "name email major year").sort({ createdAt: -1 });
  res.json(courses);
});

export const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(await course.populate("students", "name email major"));
});

export const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).populate("students", "name email major");

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.json(course);
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  await Student.updateMany({ courses: course._id }, { $pull: { courses: course._id } });
  res.json({ message: "Course deleted" });
});
