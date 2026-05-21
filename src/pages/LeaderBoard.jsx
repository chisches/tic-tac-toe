import React from "react";

function LeaderBoard () {  
    const [highScores, setHighScores] = React.useState([]);

    React.useEffect(() => {
        const storedHighScores = JSON.parse(localStorage.getItem('highScore'));
        if (storedHighScores && Array.isArray(storedHighScores) && storedHighScores.length > 0) {
            storedHighScores.sort((a, b) => b.points - a.points);
            setHighScores(storedHighScores);
        }
    }, []);
 
  return (
    <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <h1>Leaderboard</h1>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "16px",
        }}
      >
        <thead>
          <tr>
            <th style={{ borderBottom: "2px solid #333", textAlign: "left", padding: "12px" }}>Rank</th>
            <th style={{ borderBottom: "2px solid #333", textAlign: "left", padding: "12px" }}>Player</th>
            <th style={{ borderBottom: "2px solid #333", textAlign: "left", padding: "12px" }}>High Score</th>
            <th style={{ borderBottom: "2px solid #333", textAlign: "left", padding: "12px" }}>Max Winning Streak</th>
          </tr>
        </thead>
        <tbody>
          {highScores.map((item,index) => (
            <tr key={index}>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{index + 1}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.name}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.points}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.lastWinnerStack}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {
        highScores.length === 0 && (
          <p>No high scores available.</p>
        )
      }
      <p style={{ marginTop: "16px", fontStyle: "italic" }}>Note: Scores are stored locally in your browser and will not be shared across different devices or browsers.</p>
      <button onClick={() => {
        window.location.href = '/';
        }} style={{ marginTop: '15px', padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}>
        Back to Game
      </button>
    </div>
  );
};

export default LeaderBoard;
