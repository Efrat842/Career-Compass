function ResultPage({ result, onRestart, onHome }) {
  return (
    <main className="page card result-page">
      <div className="result-header">
        <h2>זו התוצאה שלך</h2>
        <p className="profession-title">{result.profession}</p>
      </div>

      <div className="result-details">
        <p>ניקוד כולל: <strong>{result.score}</strong></p>
        <p>{result.explanation}</p>
      </div>

      <div className="result-actions">
        <button className="secondary-button" onClick={onRestart}>
          נסה שוב
        </button>
        <button className="link-button" onClick={onHome}>
          חזור לדף הבית
        </button>
      </div>
    </main>
  );
}

export default ResultPage;
