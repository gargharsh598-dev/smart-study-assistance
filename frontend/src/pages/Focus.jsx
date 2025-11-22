import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import api from '../lib/api';

const socket = io('http://localhost:4000');

export default function Focus() {
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(0);
  const timerRef = useRef(null);

  function start() {
    const total = minutes * 60;
    setRemaining(total);
    socket.emit('focus:start', { minutes });
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setRemaining((r) => {
        const nr = r - 1;
        socket.emit('focus:tick', { remaining: nr });
        if (nr <= 0) { clearInterval(timerRef.current); socket.emit('focus:end'); complete(); }
        return nr;
      });
    }, 1000);
  }

  async function complete() {
    await api.post('/focus/session', { minutes });
    alert('Session completed! XP awarded.');
  }

  useEffect(() => () => clearInterval(timerRef.current), []);

  return (
    <div className="card space-y-3 max-w-md">
      <h2 className="font-semibold">Focus Mode (Pomodoro)</h2>
      <input type="number" className="input" value={minutes} onChange={(e)=>setMinutes(Number(e.target.value))} />
      <button className="btn" onClick={start}>Start</button>
      <div className="text-3xl font-mono">
        {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}
      </div>
      <p className="text-sm text-gray-600">Streak and XP are updated after each session.</p>
    </div>
  );
}
