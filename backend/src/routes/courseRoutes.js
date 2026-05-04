import express from "express";
import { createCourse, deleteCourse, getCourses, updateCourse } from "../controllers/courseController.js";

export const courseRouter = express.Router();

courseRouter.route("/").get(getCourses).post(createCourse);
courseRouter.route("/:id").put(updateCourse).delete(deleteCourse);
