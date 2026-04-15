import mongoose from "mongoose";
const quizSchema = new mongoose.Schema(
  {
    _id: String,
    type: { type: String, required: true },
    points: Number,
    score: Number,
    course: { type: String, ref: "CourseModel" },
    questions: [
      {
        question: String,
      }
    ],
    title: String,
    description: String,
    dueDate: String,
    availableDate: String,
    untilDate: String,
    shuffle: String,
    time: String,
    attempts: String,
    showcorrect: String,    
    access: String,
    oneatatime: String,
    webcam: String,
    lock: String,
    published: String,
  },
  { collection: "quizzes" }
);
export default quizSchema;