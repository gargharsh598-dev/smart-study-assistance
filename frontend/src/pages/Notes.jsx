import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Notes() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', tags: '' });

  async function load() {
    const { data } = await api.get('/notes');
    setList(data);
  }

  useEffect(() => { load(); }, []);

  async function createNote(e) {
    e.preventDefault();
    await api.post('/notes', { ...form, tags: form.tags.split(',').map(s=>s.trim()).filter(Boolean) });
    setForm({ title: '', content: '', tags: '' });
    await load();
  }

  async function summarize(id) {
    const { data } = await api.post(`/notes/${id}/summarize`);
    await load();
    alert('Summarized and flashcards created');
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <form onSubmit={createNote} className="card space-y-2">
        <input className="input" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} />
        <textarea className="input h-56" placeholder="Write notes" value={form.content} onChange={(e)=>setForm({...form, content:e.target.value})} />
        <input className="input" placeholder="Tags (comma separated)" value={form.tags} onChange={(e)=>setForm({...form, tags:e.target.value})} />
        <button className="btn">Save</button>
      </form>

      <div className="space-y-3">
        {list.map(n => (
          <div key={n._id} className="card">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{n.title}</h3>
              <button className="btn" onClick={()=>summarize(n._id)}>Summarize & Create Flashcards</button>
            </div>
            <p className="text-sm whitespace-pre-wrap mt-2">{n.content}</p>
            {n.summary && (
              <div className="mt-3">
                <h4 className="font-medium">Summary</h4>
                <ul className="list-disc ml-5 text-sm whitespace-pre-wrap">{n.summary}</ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
