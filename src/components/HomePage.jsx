function HomePage({ onStart }) {
  return (
    <main className="page card">
      <div className="hero">
        <h1>מה מתאים לי?</h1>
        <p>
          תשיב על ארבע שאלות פשוטות וגלו לאיזה מקצוע יש לך את ההעדפה החזקה ביותר לפי הנקודות.
        </p>
        <div className="profession-summary">
          <span>יש 4 מקצועות זמינים:</span>
          <ul>
            <li>מפתח תוכנה</li>
            <li>מנתח נתונים</li>
            <li>גרפיקאי</li>
            <li>מנהל מוצר</li>
          </ul>
        </div>
      </div>
      <button className="primary-button" onClick={onStart}>
        התחל את הבדיקה
      </button>
    </main>
  );
}

export default HomePage;
