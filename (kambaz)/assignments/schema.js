import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    course: { type: String, ref: "CourseModel" },
    description: String,
    points: Number,
    dueDate: String,
    availableDate: String,
  },
  { collection: "assignments" }
);
export default assignmentSchema;
