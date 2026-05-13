import React from 'react';

export default function ScoreCard({ team, name, setName, score, sets, onScore, isCritical, isWinner }) {
  const isRed = team === 'M';
  const colorClass = isRed ? 'text-red-500' : 'text-cyan-500';
  const borderClass = isRed ? 'border-red-600' : 'border-cyan-500';
  const bgBtn = isRed ? 'bg-red-600' : 'bg-cyan-500';

  return (
    <div className={`relative bg-zinc-900 rounded-3xl p-5 border-l-8 ${borderClass} ${isWinner ? 'animate-pulse bg-white' : ''} transition-all duration-300`}>
      <div className="flex justify-between items-center mb-2">
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value.toUpperCase())}
          className={`bg-transparent font-black italic outline-none w-2/3 ${colorClass}`}
        />
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-500 font-bold uppercase">Set</span>
          <span className="text-2xl font-mono">{sets}</span>
        </div>
      </div>
      
      <div className={`text-8xl text-center py-6 font-mono transition-all ${isCritical ? 'animate-bounce text-yellow-200' : 'text-white'}`}>
        {score}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => onScore(team, -1)} className="bg-zinc-800 h-14 rounded-xl font-bold text-zinc-400 border border-zinc-700 active:scale-90">-1</button>
        <button onClick={() => onScore(team, 1)} className={`${bgBtn} h-14 rounded-xl font-black text-2xl text-white active:scale-90 shadow-lg`}>+1</button>
        <button onClick={() => onScore(team, 10)} className="bg-zinc-800 h-14 rounded-xl font-bold text-zinc-400 border border-zinc-700 active:scale-90">+10</button>
      </div>
    </div>
  );
}