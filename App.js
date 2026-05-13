import React, { useState, useEffect, useCallback } from 'react';
import ScoreCard from './components/ScoreCard';
import MatchHistory from './components/MatchHistory';

const WIN_SCORE = 101;
const RESET_TIMEOUT = 15000;

export default function App() {
  const [scoreM, setScoreM] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [setM, setSetM] = useState(0);
  const [setB, setSetB] = useState(0);
  const [nameM, setNameM] = useState("TEAM MERAH");
  const [nameB, setNameB] = useState("TEAM BIRU");
  const [balak, setBalak] = useState(0);
  const [timer, setTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [idleSec, setIdleSec] = useState(0);
  const [history, setHistory] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const [winnerMatch, setWinnerMatch] = useState(null);

  // Auto-Balak & Timer Logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (isLocked) return;

      if (isTimerActive) {
        setTimer((prev) => {
          if (prev <= 1) {
            setIsTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      } else if (scoreM > 0 || scoreB > 0) {
        setIdleSec((prev) => {
          if (prev >= 9) {
            setBalak((b) => Math.min(6, b + 1));
            return 0;
          }
          return prev + 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerActive, scoreM, scoreB, isLocked]);

  const handleScore = (team, val) => {
    if (isLocked) return;
    setIdleSec(0);
    if (team === 'M') {
      const newScore = Math.max(0, scoreM + val);
      setScoreM(newScore);
      if (newScore >= WIN_SCORE) triggerWin('M');
    } else {
      const newScore = Math.max(0, scoreB + val);
      setScoreB(newScore);
      if (newScore >= WIN_SCORE) triggerWin('B');
    }
  };

  const triggerWin = (winner) => {
    setIsLocked(true);
    setIsTimerActive(false);
    
    // Apolo Logic
    const isApolo = (winner === 'M' ? scoreB : scoreM) === 0 && balak > 0;
    const bonusSet = isApolo ? 2 : 1;

    setTimeout(() => {
      const currentRound = {
        m: winner === 'M' ? WIN_SCORE : scoreM,
        b: winner === 'B' ? WIN_SCORE : scoreB,
        winner
      };
      setHistory([currentRound, ...history]);

      let newSetM = setM;
      let newSetB = setB;

      if (winner === 'M') {
        newSetM += bonusSet;
        setSetM(newSetM);
      } else {
        newSetB += bonusSet;
        setSetB(newSetB);
      }

      // Reset Ronde
      setScoreM(0);
      setScoreB(0);
      setBalak(0);
      setIsLocked(false);

      // Check Match Winner
      if (newSetM >= 2 || newSetB >= 2) {
        setWinnerMatch(newSetM >= 2 ? nameM : nameB);
        setTimeout(() => window.location.reload(), RESET_TIMEOUT);
      }
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 flex flex-col items-center font-sans select-none">
      {/* Header Status */}
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center mb-6">
        <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest">Status Hub</span>
        <div className="text-5xl font-mono text-yellow-400 mt-1">
          {isTimerActive ? timer : `bL ${balak}`}
        </div>
      </div>

      {/* Score Cards */}
      <div className="w-full max-w-md space-y-4">
        <ScoreCard 
          team="M" 
          name={nameM} 
          setName={setNameM} 
          score={scoreM} 
          sets={setM} 
          onScore={handleScore} 
          isCritical={scoreM >= 90}
          isWinner={isLocked && scoreM >= WIN_SCORE}
        />
        <ScoreCard 
          team="B" 
          name={nameB} 
          setName={setNameB} 
          score={scoreB} 
          sets={setB} 
          onScore={handleScore} 
          isCritical={scoreB >= 90}
          isWinner={isLocked && scoreB >= WIN_SCORE}
        />
      </div>

      {/* Control */}
      <button 
        onClick={() => { setTimer(30); setIsTimerActive(true); setIdleSec(0); }}
        className="w-full max-w-md bg-yellow-500 text-black font-black py-4 rounded-2xl mt-6 text-xl active:scale-95 transition-transform"
      >
        START TIMER
      </button>

      {/* History */}
      <MatchHistory history={history} nameM={nameM} nameB={nameB} />

      {/* Match Over Overlay */}
      {winnerMatch && (
        <div className="fixed inset-0 bg-black/f5 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6 text-center">
          <h1 className="text-yellow-500 font-bold tracking-widest mb-2 uppercase">Match Completed</h1>
          <h2 className="text-5xl font-black text-white mb-8">{winnerMatch} MENANG!</h2>
          <div className="w-64 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="bg-yellow-500 h-full animate-[progress_15s_linear_forwards]"></div>
          </div>
        </div>
      )}
    </div>
  );
}