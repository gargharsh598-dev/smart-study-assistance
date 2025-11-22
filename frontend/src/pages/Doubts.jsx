import React, { useState } from 'react';
import api from '../lib/api';

export default function Doubts() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);

  async function solve() {
    const { data } = await api.post('/ai/solve', { prompt });
    setResult(data);
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card space-y-2">
        <textarea className="input h-64" placeholder="Type your question or describe the problem" value={prompt} onChange={(e)=>setPrompt(e.target.value)} />
        <button className="btn" onClick={solve}>Solve</button>
      </div>
      <div className="card">
        {result ? (
          <div>
            <h3 className="font-semibold">Steps</h3>
            <ol className="list-decimal ml-6 text-sm">
              {result.steps?.map((s, i) => <li key={i} className="mb-1">{s}</li>)}
            </ol>
            <h3 className="font-semibold mt-3">Answer</h3>
            <p>{result.answer}</p>
          </div>
        ) : <p className="text-sm text-gray-600">No solution yet.</p>}
      </div>
    </div>
  );
}
