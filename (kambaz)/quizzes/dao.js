import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao(db) {
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function createQuiz(quiz) {
    const newQuiz = { ...quiz, _id: uuidv4() };
    return model.create(newQuiz);
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  function updateQuiz(quizId, quizUpdates) {
    return model.updateOne({ _id: quizId }, { $set: quizUpdates });
  }
  function publishQuiz(quizId) {
    return model.updateOne({ _id: quizId }, { $set: { published: "yes" } });
  }
  function unpublishQuiz(quizId) {
    return model.updateOne({ _id: quizId }, { $set: { published: "no" } }); 
  }
  return {
    findQuizzesForCourse,
    createQuiz,
    deleteQuiz,
    updateQuiz,
    publishQuiz,
    unpublishQuiz,
  };
}
