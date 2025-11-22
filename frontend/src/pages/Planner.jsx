import React, { useState } from 'react';
import api from '../lib/api';

export default function Planner() {
  const [examDate, setExamDate] = useState('');
  const [dailyHours, setDailyHours] = useState(2);
  const [subjects, setSubjects] = useState([{ name: '', chapters: [{ title: '', weightage: 1, difficulty: 1 }] }]);
  const [plan, setPlan] = useState(null);

  function addSubject() { setSubjects([...subjects, { name: '', chapters: [{ title: '', weightage: 1, difficulty: 1 }] }]); }
  function addChapter(si) {
    const s = [...subjects];
    s[si].chapters.push({ title: '', weightage: 1, difficulty: 1 });
    setSubjects(s);
  }

  async function generate(e) {
    e.preventDefault();
    const { data } = await api.post('/planner/create', { examDate, dailyHours, subjects });
    setPlan(data);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={generate} className="card space-y-3">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="label">Exam Date</label>
            <input type="date" className="input" value={examDate} onChange={(e)=>setExamDate(e.target.value)} />
          </div>
          <div>
            <label className="label">Daily Hours</label>
            <input type="number" className="input" value={dailyHours} onChange={(e)=>setDailyHours(Number(e.target.value))} />
          </div>
        </div>
        <div className="space-y-3">
          {subjects.map((s, si) => (
            <div key={si} className="border p-3 rounded-md">
              <input className="input mb-2" placeholder="Subject name" value={s.name} onChange={(e)=>{
                const c=[...subjects]; c[si].name=e.target.value; setSubjects(c);
              }} />
              {s.chapters.map((c, ci) => (
                <div key={ci} className="grid md:grid-cols-3 gap-2">
                  <input className="input" placeholder="Chapter" value={c.title} onChange={(e)=>{const cs=[...subjects]; cs[si].chapters[ci].title=e.target.value; setSubjects(cs);}} />
                  <input type="number" className="input" placeholder="Weightage" value={c.weightage} onChange={(e)=>{const cs=[...subjects]; cs[si].chapters[ci].weightage=Number(e.target.value); setSubjects(cs);}} />
                  <input type="number" className="input" placeholder="Difficulty" value={c.difficulty} onChange={(e)=>{const cs=[...subjects]; cs[si].chapters[ci].difficulty=Number(e.target.value); setSubjects(cs);}} />
                </div>
              ))}
              <button type="button" className="btn mt-2" onClick={()=>addChapter(si)}>Add Chapter</button>
            </div>
          ))}
          <button type="button" className="btn" onClick={addSubject}>Add Subject</button>
        </div>
        <button className="btn">Generate Plan</button>
      </form>

      {plan && (
        <div className="card">
          <h2 className="font-semibold mb-2">Timetable</h2>
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-sm">
              <thead><tr><th className="text-left">Date</th><th className="text-left">Subject</th><th className="text-left">Topic</th><th>Duration</th></tr></thead>
              <tbody>
                {plan.timetable.map((s, i) => (
                  <tr key={i} className="border-b">
                    <td>{new Date(s.date).toLocaleString()}</td>
                    <td>{s.subject}</td>
                    <td>{s.topic}</td>
                    <td className="text-center">{s.durationMins}m</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
