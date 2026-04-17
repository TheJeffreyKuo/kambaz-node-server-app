import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
export default function QuestionsDao() {
  function findQuestionsForQuiz(quizId) {
    return model.find({ quiz: quizId });
  }
  function findQuestionById(questionId) {
    return model.findOne({ _id: questionId });
  }
  function createQuestion(question) {
    const newQuestion = { ...question, _id: question._id || uuidv4() };
    return model.create(newQuestion);
  }
  function updateQuestion(questionId, updates) {
    return model.findOneAndUpdate({ _id: questionId }, { $set: updates }, { new: true });
  }
  function deleteQuestion(questionId) {
    return model.deleteOne({ _id: questionId });
  }
  return {
    findQuestionsForQuiz,
    findQuestionById,
    createQuestion,
    updateQuestion,
    deleteQuestion,
  };
}
