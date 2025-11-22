import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Flashcards() {
  const [notes, setNotes] = useState([]);

  async function load() {
    const { data } = await api.get('/notes');
    setNotes(data);
  }

  useEffect(() => { load(); }, []);

  async function review(id, index, rating) {
    await api.post(`/notes/${id}/flashcards/review`, { index, rating });
    await load();
  }

  return (
    <div className="space-y-4">
      {notes.filter(n => (n.flashcards||[]).length).map(n => (
        <div key={n._id} className="card">
          <h3 className="font-semibold">{n.title}</h3>
          <div className="grid md:grid-cols-2 gap-3 mt-2">
            {n.flashcards.map((f, i) => (
              <div key={i} className="border p-3 rounded">
                <p className="font-medium">Q: {f.front}</p>
                <p className="mt-2">A: {f.back}</p>
                <div className="mt-2 flex gap-2">
                  {[1,2,3,4,5].map(r => (
                    <button key={r} className="btn" onClick={()=>review(n._id,i,r)}>{r}</button>
                  ))}
                </div>
                {f.nextReview && <p className="text-xs text-gray-500 mt-1">Next: {new Date(f.nextReview).toLocaleDateString()}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
