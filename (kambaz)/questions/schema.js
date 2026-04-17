import mongoose from "mongoose";
const questionSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    title: String,
    type: {
      type: String,
      enum: ["multiple_choice", "true_false", "fill_in_blank"],
    },
    points: Number,
    question: String,
    choices: [
      {
        id: String,
        text: String,
        isCorrect: Boolean,
      },
    ],
    correctAnswer: Boolean,
    possibleAnswers: [String],
  },
  { collection: "questions" }
);
export default questionSchema;
