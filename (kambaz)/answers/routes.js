import AnswersDao from "./dao.js";
export default function AnswerRoutes(app, db) {
  const dao = AnswersDao(db);
  const findAnswersForCurrentUser = async (req, res) => {
    const { quizId } = req.params;
    const user = req.session["currentUser"];
    if (!user) {
      return res.json([]);
    }
    const answers = await dao.findAnswersForQuizByUser(quizId, user._id);
    res.json(answers);
  };
  const submitAnswer = async (req, res) => {
    const { questionId } = req.params;
    const user = req.session["currentUser"];
    if (!user) {
      return res.status(401).json({ error: "Not signed in" });
    }
    try {
      const { answer } = req.body;
      const saved = await dao.createOrUpdateAnswer(user._id, questionId, answer);
      res.json(saved);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };
  app.get("/api/quizzes/:quizId/answers/current", findAnswersForCurrentUser);
  app.post("/api/questions/:questionId/answers", submitAnswer);
}
