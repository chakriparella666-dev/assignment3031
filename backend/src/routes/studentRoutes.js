import express from "express";
import { createStudent, deleteStudent, getStudents, updateStudent } from "../controllers/studentController.js";

export const studentRouter = express.Router();

studentRouter.route("/").get(getStudents).post(createStudent);
studentRouter.route("/:id").put(updateStudent).delete(deleteStudent);
