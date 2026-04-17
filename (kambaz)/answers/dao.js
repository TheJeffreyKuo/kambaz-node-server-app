import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
import questionModel from "../questions/model.js";
import quizModel from "../quizzes/model.js";

export default function AnswersDao() {
  function findAnswersForQuizByUser(quizId, userId) {
    return model.find({ quiz: quizId, user: userId });
  }

  function computeCorrect(question, answer) {
    if (question.type === "multiple_choice") {
      const chosen = (question.choices || []).find((c) => c.id === answer);
      return chosen?.isCorrect === true;
    }
    if (question.type === "true_false") {
      const asBool = answer === true || answer === "true";
      return asBool === question.correctAnswer;
    }
    if (question.type === "fill_in_blank") {
      const userText = String(answer ?? "").trim().toLowerCase();
      return (question.possibleAnswers || []).some(
        (a) => String(a ?? "").trim().toLowerCase() === userText
      );
    }
    return false;
  }

  async function createOrUpdateAnswer(userId, questionId, answer) {
    const question = await questionModel.findOne({ _id: questionId });
    if (!question) {
      throw new Error("Question not found");
    }
    const quiz = await quizModel.findOne({ _id: question.quiz });
    const limit = quiz?.multipleAttempts ? (quiz.howManyAttempts || 1) : 1;
    const previous = await model.findOne({ user: userId, question: questionId });
    const correct = computeCorrect(question, answer);
    if (previous) {
      if (previous.attemptNumber >= limit) {
        throw new Error("Maximum attempts reached");
      }
      await model.updateOne(
        { _id: previous._id },
        {
          $set: {
            answer,
            correct,
            attemptNumber: previous.attemptNumber + 1,
          },
        }
      );
      return { ...previous.toObject(), answer, correct, attemptNumber: previous.attemptNumber + 1 };
    }
    const created = await model.create({
      _id: uuidv4(),
      user: userId,
      quiz: question.quiz,
      question: questionId,
      answer,
      correct,
      attemptNumber: 1,
    });
    return created;
  }

  return {
    findAnswersForQuizByUser,
    createOrUpdateAnswer,
  };
}
