import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    major: {
      type: String,
      required: true,
      trim: true
    },
    year: {
      type: String,
      enum: ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"],
      default: "Freshman"
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      default: null
    },
    courses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
      }
    ]
  },
  { timestamps: true }
);

export const Student = mongoose.model("Student", studentSchema);
