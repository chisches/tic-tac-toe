import React from "react";

// const mockHighScores = [
//   { name: "Saitama", points: 9999, lastWinnerStreak: 15 },
//   { name: "Goku", points: 8500, lastWinnerStreak: 12 },
//   { name: "Naruto", points: 4200, lastWinnerStreak: 5 },
//   { name: "Luffy", points: 6100, lastWinnerStreak: 8 },
//   { name: "Zoro", points: 5900, lastWinnerStreak: 7 },
//   { name: "Deku", points: 3100, lastWinnerStreak: 4 },
//   { name: "Tanjiro", points: 3800, lastWinnerStreak: 6 },
//   { name: "Eren", points: 2500, lastWinnerStreak: 3 },
//   { name: "Killua", points: 7200, lastWinnerStreak: 9 },
//   { name: "Gon", points: 6800, lastWinnerStreak: 8 },
//   { name: "Ichigo", points: 5500, lastWinnerStreak: 6 },
//   { name: "Mob", points: 9000, lastWinnerStreak: 11 }
// ];
function LeaderBoard () {  
    const [highScores, setHighScores] = React.useState([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    const rowsPerPage = 5; 

    React.useEffect(() => {
        const storedHighScores = JSON.parse(localStorage.getItem('highScore'));
        if (storedHighScores && Array.isArray(storedHighScores) && storedHighScores.length > 0) {
            storedHighScores.sort((a, b) => b.points - a.points);
            setHighScores(storedHighScores); 
        }
    }, []);

    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;

    const currentRows = highScores.slice(indexOfFirstRow, indexOfLastRow);

    const totalPages = Math.ceil(highScores.length / rowsPerPage);
 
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
          {currentRows.map((item, index) => (
            <tr key={indexOfFirstRow + index}>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{indexOfFirstRow + index + 1}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.name}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.points}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.lastWinnerStreak}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {
        highScores.length === 0 && (
          <p>No high scores available.</p>
        )
      }

      {highScores.length > 0 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", marginTop: "20px" }}>
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{ padding: '6px 12px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
            Previous
          </button>
          
          <span>Page {currentPage} of {totalPages}</span>
          
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            style={{ padding: '6px 12px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
          >
            Next
          </button>
        </div>
      )}

      <hr style={{ border: "0", borderTop: "1px solid #eee", marginTop: "24px" }} />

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