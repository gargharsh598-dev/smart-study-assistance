import React, { useState } from 'react';
import api from '../lib/api';

export default function ExamAnalyzer() {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  async function analyzeText() {
    const { data } = await api.post('/exam/analyze', { text });
    setResult(data);
  }

  async function analyzePdf() {
    const fd = new FormData();
    fd.append('file', file);
    const { data } = await api.post('/exam/analyze', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setResult(data);
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card space-y-2">
        <textarea className="input h-64" placeholder="Paste past papers text" value={text} onChange={(e)=>setText(e.target.value)} />
        <div className="flex gap-2">
          <button className="btn" onClick={analyzeText}>Analyze Text</button>
          <input type="file" onChange={(e)=>setFile(e.target.files[0])} />
          <button className="btn" disabled={!file} onClick={analyzePdf}>Analyze PDF</button>
        </div>
      </div>
      <div className="card">
        {result ? (
          <div>
            <h3 className="font-semibold">Repeated Questions</h3>
            <ul className="list-disc ml-5 text-sm">
              {result.repeatedQuestions?.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
            <h3 className="font-semibold mt-3">Important Chapters</h3>
            <ul className="list-disc ml-5 text-sm">
              {result.importantChapters?.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        ) : <p className="text-sm text-gray-600">No analysis yet.</p>}
      </div>
    </div>
  );
}
