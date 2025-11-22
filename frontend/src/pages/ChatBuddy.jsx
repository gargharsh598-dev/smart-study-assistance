import React, { useState } from 'react';
import api from '../lib/api';

export default function ChatBuddy() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  async function send() {
    const { data } = await api.post('/ai/chat', { message: input, context: messages });
    setMessages([...messages, { role: 'user', content: input }, { role: 'assistant', content: data.reply }]);
    setInput('');
  }

  return (
    <div className="card max-w-3xl">
      <div className="h-96 overflow-auto space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={`p-2 rounded ${m.role==='user'?'bg-primary text-white self-end':'bg-gray-100'}`}>{m.content}</div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input className="input flex-1" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask me anything..." />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
