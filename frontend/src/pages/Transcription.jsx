import React, { useState } from 'react';
import api from '../lib/api';

export default function Transcription() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');

  async function uploadAudio() {
    const fd = new FormData();
    fd.append('audio', file);
    const { data } = await api.post('/transcription/audio', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setText(data.text);
  }

  return (
    <div className="card space-y-3">
      <h2 className="font-semibold">Lecture Transcription</h2>
      <input type="file" accept="audio/*" onChange={(e)=>setFile(e.target.files[0])} />
      <button className="btn" onClick={uploadAudio} disabled={!file}>Transcribe</button>
      <pre className="bg-gray-100 p-3 rounded whitespace-pre-wrap">{text}</pre>
    </div>
  );
}
