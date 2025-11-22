import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Bookmarks() {
  const [list, setList] = useState([]);
  const [videoUrl, setVideoUrl] = useState('');

  async function load() {
    const { data } = await api.get('/bookmarks');
    setList(data);
  }

  useEffect(() => { load(); }, []);

  async function add() {
    const { data } = await api.post('/bookmarks', { videoUrl });
    setVideoUrl('');
    await load();
  }

  return (
    <div className="space-y-4">
      <div className="card flex gap-2">
        <input className="input flex-1" placeholder="YouTube URL" value={videoUrl} onChange={(e)=>setVideoUrl(e.target.value)} />
        <button className="btn" onClick={add}>Analyze</button>
      </div>
      {list.map(b => (
        <div key={b._id} className="card">
          <h3 className="font-semibold">{b.title || b.videoUrl}</h3>
          <ul className="list-disc ml-5 text-sm mt-2">
            {b.timestamps?.map((t, i) => (
              <li key={i}>{new Date(t.time*1000).toISOString().substr(11,8)} - {t.label}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
