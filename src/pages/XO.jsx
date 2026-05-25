import { useState, useEffect } from 'react';

function Square({ value, onSquareClick, disabled }) {
  return (
    <span  className="square" onClick={onSquareClick}>
     <button style={{width: 80, height: 80, margin: 5,  }} className="square" onClick={onSquareClick} disabled={disabled}>
      
      <label style={{ fontSize: '42px', fontWeight: 'bold', color: value === 'X' ? '#007bff' : '#dc3545', opacity: value ? 1 : 0 }}>
        {value ? value : 'N'}
      </label>
    </button>
    </span>
  );
}

function Board({ xIsNext, squares, onPlay, user, isGameOver, onReset, points, setPoints, lastWinnerStreak, setLastWinnerStreak }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i] || !xIsNext) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  
  let status;
  if (winner) {
    status = 'Winner: ' + {X: user.name, O: 'Bots'}[winner];
    
  } else {
    if (!squares.includes(null)) {
      status = 'It\'s a draw!';
      
    } else
    status = 'Next player: ' + (xIsNext ? user.name : 'Bots');
  }
    useEffect(() => {  
        
        winner &&
        setPoints({[winner]: points[winner] + 1, [winner === 'X' ? 'O' : 'X']: points[winner === 'X' ? 'O' : 'X']-1
        });
        if(!squares.includes(null)) {
            setLastWinnerStreak([]);
        }
        winner && setLastWinnerStreak(winner === lastWinnerStreak[lastWinnerStreak.length - 1] ? [...lastWinnerStreak, winner] : [winner]);
        
        // console.log('Points:', points);
        
        // console.log('Last Winner Streak:', lastWinnerStreak);
    }, [winner, squares]);
    useEffect(() => {
        if (lastWinnerStreak.length === 3) {
           setPoints({...points, [lastWinnerStreak[0]]: points[lastWinnerStreak[0]] + 1});
           setLastWinnerStreak([]);
        }
    }, [lastWinnerStreak, user.name]);

    return (
        <>
            <div className="status" style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>{status}</div>
            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleClick(0)}  />
                <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
            <div className="points" style={{display:'flex', flexDirection: 'row', justifyContent: 'space-around', marginTop: '20px', width: '100%'}}>
                <p>{user.name}'s Score: {points.X}</p>
                {/* <p>Bots: {points.O}</p> */}
            </div>
            {isGameOver && (
                <button className="reset-button" onClick={onReset} style={{ marginTop: '15px', padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}>
                Play Again 🔄
                </button>
            )}
    </>
  );
}

export default function XO({ user }) {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [lastWinnerStreak, setLastWinnerStreak] = useState([]);
  const [points, setPoints] = useState({ X: 0, O: 0 });
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winner = calculateWinner(currentSquares);
  const isDraw = !currentSquares.includes(null);
  const isGameOver = !!winner || isDraw;
  
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function handleReset() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }
function checkHighScoreBoard(points, lastWinnerStreak){
    const highScore = localStorage.getItem('highScore') ? JSON.parse(localStorage.getItem('highScore')) : null;
    // console.log('Current High Score:', highScore);
    if(!highScore && points.X > 0) {
        localStorage.setItem('highScore', JSON.stringify([{ name: user.name, points: points.X, id: user.id, lastWinnerStreak: lastWinnerStreak.length }])); 
    }else if (points.X > 0) {
        
        const updatedHighScore = [...highScore.filter(player => player.id !== user.id), { name: user.name, points: points.X, id: user.id, lastWinnerStreak: lastWinnerStreak.length }];
        localStorage.setItem('highScore', JSON.stringify(updatedHighScore));    
        
    }
    // console.log('High Score:', JSON.parse(localStorage.getItem('highScore')));

    
  }
   useEffect(() => {
    checkHighScoreBoard(points,lastWinnerStreak);
  }, [points, lastWinnerStreak]);
  useEffect(() => {
    if (xIsNext || calculateWinner(currentSquares) || !currentSquares.includes(null)) {
      return;
    }

    const timer = setTimeout(() => {
      const bestMove = findBestMove(currentSquares);

      const nextSquares = currentSquares.slice();
      nextSquares[bestMove] = 'O'; 
      handlePlay(nextSquares);
    }, 600); 

    return () => clearTimeout(timer);
  }, [xIsNext, currentSquares]);

 
  
  return (
    <div className="game">
        <h1 className="game-title">Tic Tac Toe</h1>
      <div className="game-board">
        <Board 
            xIsNext={xIsNext} 
            squares={currentSquares} 
            onPlay={handlePlay} 
            user={user} 
            isGameOver={isGameOver}
            onReset={handleReset}
            points={points}
            setPoints={setPoints}
            setLastWinnerStreak={setLastWinnerStreak}
            lastWinnerStreak={lastWinnerStreak}
        />
      </div>
      <button style={{ marginTop: '15px', padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }} onClick={ () => window.location.href = '/leaderboard'}>View Leaderboard</button>
    
    </div>
  );
}
function findBestMove(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] === 'O' && squares[b] === 'O' && squares[c] === null) return c;
    if (squares[a] === 'O' && squares[c] === 'O' && squares[b] === null) return b;
    if (squares[b] === 'O' && squares[c] === 'O' && squares[a] === null) return a;
  }

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] === 'X' && squares[b] === 'X' && squares[c] === null) return c;
    if (squares[a] === 'X' && squares[c] === 'X' && squares[b] === null) return b;
    if (squares[b] === 'X' && squares[c] === 'X' && squares[a] === null) return a;
  }

  if (squares[4] === null) return 4;

  const emptySquares = squares
    .map((square, index) => (square === null ? index : null))
    .filter((val) => val !== null);
    
  return emptySquares[Math.floor(Math.random() * emptySquares.length)];
}
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}