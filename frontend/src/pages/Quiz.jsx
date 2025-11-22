import React, { useState } from 'react';
import api from '../lib/api';

export default function Quiz() {
  const [text, setText] = useState('');
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [file, setFile] = useState(null);

  async function createFromText() {
    const { data } = await api.post('/quiz/from-text', { text, topic });
    setQuiz(data);
  }

  async function createFromPdf() {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('topic', topic);
    const { data } = await api.post('/quiz/from-pdf', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setQuiz(data);
  }

  async function submitAnswers(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const answers = quiz.questions.map((q, i) => formData.get(`q_${i}`));
    const { data } = await api.post(`/quiz/${quiz._id}/attempt`, { answers });
    setQuiz(data.quiz);
    alert(`Score: ${data.score}/${data.total}`);
  }

  return (
    <div className="space-y-6">
      <div className="card space-y-3">
        <input className="input" placeholder="Topic" value={topic} onChange={(e)=>setTopic(e.target.value)} />
        <textarea className="input h-32" placeholder="Paste study text" value={text} onChange={(e)=>setText(e.target.value)} />
        <div className="flex gap-2">
          <button className="btn" onClick={createFromText}>Generate from Text</button>
          <input type="file" onChange={(e)=>setFile(e.target.files[0])} />
          <button className="btn" onClick={createFromPdf} disabled={!file}>Generate from PDF</button>
        </div>
      </div>

      {quiz && (
        <form className="card space-y-3" onSubmit={submitAnswers}>
          <h2 className="font-semibold">Quiz: {quiz.topic}</h2>
          {quiz.questions.map((q, i) => (
            <div key={i} className="border p-3 rounded">
              <p className="font-medium">{i+1}. {q.prompt}</p>
              {q.type === 'mcq' && (
                <div className="mt-2 space-y-1">
                  {q.options.map((opt, oi) => (
                    <label key={oi} className="flex gap-2 items-center">
                      <input type="radio" name={`q_${i}`} value={opt} /> {opt}
                    </label>
                  ))}
                </div>
              )}
              {q.type === 'tf' && (
                <div className="mt-2 flex gap-4">
                  <label><input type="radio" name={`q_${i}`} value="true" /> True</label>
                  <label><input type="radio" name={`q_${i}`} value="false" /> False</label>
                </div>
              )}
              {q.type === 'short' && (
                <input className="input mt-2" name={`q_${i}`} />
              )}
            </div>
          ))}
          <button className="btn">Submit</button>
        </form>
      )}
    </div>
  );
}
