import QuestionsDao from "./dao.js";
export default function QuestionRoutes(app, db) {
  const dao = QuestionsDao(db);
  const findQuestionsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const questions = await dao.findQuestionsForQuiz(quizId);
    res.json(questions);
  };
  const createQuestion = async (req, res) => {
    const { quizId } = req.params;
    const question = { ...req.body, quiz: quizId };
    delete question._id;
    const newQuestion = await dao.createQuestion(question);
    res.json(newQuestion);
  };
  const updateQuestion = async (req, res) => {
    const { questionId } = req.params;
    const updates = { ...req.body };
    delete updates._id;
    const updated = await dao.updateQuestion(questionId, updates);
    res.json(updated);
  };
  const deleteQuestion = async (req, res) => {
    const { questionId } = req.params;
    const status = await dao.deleteQuestion(questionId);
    res.json(status);
  };
  app.get("/api/courses/:courseId/quizzes/:quizId/questions", findQuestionsForQuiz);
  app.post("/api/courses/:courseId/quizzes/:quizId/questions", createQuestion);
  app.put("/api/quizzes/questions/:questionId", updateQuestion);
  app.delete("/api/quizzes/questions/:questionId", deleteQuestion);
}
