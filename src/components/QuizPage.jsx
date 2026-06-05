function QuizPage({ questions, answers, setAnswers, onFinish, onBack }) {
  const handleChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const allAnswered = questions.every((q) => answers[q.id]);

  return (
    <main className="page card">
      <div className="quiz-header">
        <div>
          <h2>השאלון</h2>
          <p className="quiz-subtitle">בחר בכל שאלה האם זה מתאים לך או לא מתאים לך.</p>
          <p className="quiz-description">
            השארת תשובות ב'כן' ו'לא' תעזור לנו למצוא עבורך את המקצוע המתאים ביותר.
          </p>
        </div>
        <button className="link-button" onClick={onBack}>
          ← חזרה
        </button>
      </div>

      <div className="questions-list">
        {questions.map((question) => (
          <div key={question.id} className="question-item">
            <p className="question-text">{question.text}</p>
            <select
              value={answers[question.id] || ''}
              onChange={(event) => handleChange(question.id, event.target.value)}
            >
              <option value="" disabled>
                בחר תשובה
              </option>
              <option value="כן">כן מתאים לי</option>
              <option value="לא">לא מתאים לי</option>
            </select>
          </div>
        ))}
      </div>

      <button className="primary-button" onClick={onFinish} disabled={!allAnswered}>
        הצג תוצאה
      </button>
    </main>
  );
}

export default QuizPage;
