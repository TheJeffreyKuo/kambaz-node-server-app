import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao() {
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findOne({ _id: quizId });
  }
  function createQuiz(quiz) {
    const newQuiz = { ...quiz, _id: quiz._id || uuidv4() };
    return model.create(newQuiz);
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  function updateQuiz(quizId, quizUpdates) {
    return model.updateOne({ _id: quizId }, { $set: quizUpdates });
  }
  function publishQuiz(quizId) {
    return model.updateOne({ _id: quizId }, { $set: { published: true } });
  }
  function unpublishQuiz(quizId) {
    return model.updateOne({ _id: quizId }, { $set: { published: false } });
  }
  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    deleteQuiz,
    updateQuiz,
    publishQuiz,
    unpublishQuiz,
  };
}
