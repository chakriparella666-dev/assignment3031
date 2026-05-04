import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { courseRouter } from "./routes/courseRoutes.js";
import { studentRouter } from "./routes/studentRoutes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "assignment30-api" });
});

app.get("/", (_req, res) => {
  res.json({
    message: "Assignment 30 API is running",
    health: "/api/health",
    courses: "/api/courses",
    students: "/api/students"
  });
});

app.use("/api/students", studentRouter);
app.use("/api/courses", courseRouter);

app.use((err, _req, res, _next) => {
  const statusCode = err.name === "ValidationError" || err.code === 11000 ? 400 : 500;
  const message = err.code === 11000 ? "Duplicate value already exists" : err.message;
  res.status(statusCode).json({ message });
});
