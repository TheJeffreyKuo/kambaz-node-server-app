import mongoose from "mongoose";
const answerSchema = new mongoose.Schema(
  {
    _id: String,
    user: { type: String, ref: "UserModel" },
    quiz: { type: String, ref: "QuizModel" },
    question: { type: String, ref: "QuestionModel" },
    answer: mongoose.Schema.Types.Mixed,
    correct: Boolean,
    attemptNumber: Number,
  },
  { collection: "answers" }
);
export default answerSchema;
