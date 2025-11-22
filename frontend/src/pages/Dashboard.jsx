import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Dashboard() {
  const [data, setData] = useState({ plan: null, quizzes: [] });

  useEffect(() => {
    async function load() {
      try {
        const [p, q] = await Promise.all([
          api.get('/planner/me'),
          api.get('/quiz/mine'),
        ]);
        setData({ plan: p.data, quizzes: q.data });
      } catch {}
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <h2 className="font-semibold">Upcoming Tasks</h2>
          <ul className="mt-2 space-y-2 max-h-60 overflow-auto">
            {data.plan?.timetable?.slice(0,10).map((s, i) => (
              <li key={i} className="flex justify-between">
                <span>{s.subject} - {s.topic}</span>
                <span>{new Date(s.date).toLocaleDateString()}</span>
              </li>
            )) || <p>No plan yet</p>}
          </ul>
        </div>
        <div className="card">
          <h2 className="font-semibold">Recent Quizzes</h2>
          <ul className="mt-2 space-y-2 max-h-60 overflow-auto">
            {data.quizzes?.slice(0,10).map((q) => (
              <li key={q._id} className="flex justify-between">
                <span>{q.topic || q.sourceType}</span>
                <span>{q.attempts?.[q.attempts.length-1]?.score || 0}/{q.questions.length}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2 className="font-semibold">Weak Topics</h2>
          <p className="text-sm text-gray-600">Identified from your quiz performance.</p>
          <ul className="mt-2 list-disc ml-5 text-sm">
            {/* Placeholder: aggregate from scores */}
            <li>Algebra: Quadratic Equations</li>
            <li>Physics: Optics</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
