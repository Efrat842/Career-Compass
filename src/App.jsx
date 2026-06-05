import { useEffect, useState } from 'react';
import HomePage from './components/HomePage.jsx';
import QuizPage from './components/QuizPage.jsx';
import ResultPage from './components/ResultPage.jsx';

const professionDescriptions = {
  'מפתח תוכנה': 'אתה אוהב לפתור בעיות מורכבות וליצור פתרונות באמצעות קוד.',
  'מנתח נתונים': 'אתה נהנה לעבוד עם נתונים, להבין מגמות ולהשפיע על החלטות עסקיות.',
  'גרפיקאי': 'אתה אוהב ליצור חוויות ויזואליות ולבנות עיצוב מושך ומדויק.',
  'מנהל מוצר': 'אתה מתעלה בתיאום אנשים, קבלת החלטות והובלת פרויקטים משמעותיים.'
};

function App() {
  const [questions, setQuestions] = useState([]);
  const [page, setPage] = useState('home');
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/questions.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error('שגיאה בטעינת השאלות.');
        }
        return res.json();
      })
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const startQuiz = () => {
    setAnswers({});
    setResult(null);
    setPage('quiz');
  };

  const finishQuiz = () => {
    const professionScores = {};
    questions.forEach((question) => {
      const answer = answers[question.id];
      if (answer === 'כן') {
        Object.entries(question.weights).forEach(([profession, weight]) => {
          professionScores[profession] = (professionScores[profession] || 0) + weight;
        });
      }
    });

    const topProfession = Object.entries(professionScores).reduce((best, current) => {
      if (!best || current[1] > best[1]) {
        return current;
      }
      return best;
    }, null);

    setResult({
      profession: topProfession?.[0] ?? 'לא נמצאה התאמה',
      score: topProfession?.[1] ?? 0,
      explanation: topProfession ? professionDescriptions[topProfession[0]] : 'לא הצלחנו לקבוע מקצוע מתאים.'
    });
    setPage('result');
  };

  if (loading) {
    return <div className="app-shell">טוען שאלות...</div>;
  }

  if (error) {
    return <div className="app-shell">שגיאה: {error}</div>;
  }

  return (
    <div className="app-shell">
      {page === 'home' && <HomePage onStart={startQuiz} />}
      {page === 'quiz' && (
        <QuizPage
          questions={questions}
          answers={answers}
          setAnswers={setAnswers}
          onFinish={finishQuiz}
          onBack={() => setPage('home')}
        />
      )}
      {page === 'result' && result && (
        <ResultPage
          result={result}
          onRestart={startQuiz}
          onHome={() => setPage('home')}
        />
      )}
    </div>
  );
}

export default App;
