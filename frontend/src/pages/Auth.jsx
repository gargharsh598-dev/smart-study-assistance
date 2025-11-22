import React, { useState } from 'react';
import { login, register } from '../lib/auth';

export default function Auth() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  async function submit(e) {
    e.preventDefault();
    try {
      if (tab === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      window.location.href = '/';
    } catch (e) {
      alert(e.response?.data?.message || e.message);
    }
  }

  const googleUrl = 'http://localhost:4000/api/auth/google';

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <div className="card w-full max-w-md">
        <div className="flex gap-4 mb-4">
          <button className={`btn ${tab==='login'?'':'opacity-50'}`} onClick={()=>setTab('login')}>Login</button>
          <button className={`btn ${tab==='register'?'':'opacity-50'}`} onClick={()=>setTab('register')}>Register</button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          {tab==='register' && (
            <div>
              <label className="label">Name</label>
              <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
            </div>
          )}
          <div>
            <label className="label">Email</label>
            <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          </div>
          <button className="btn w-full" type="submit">{tab==='login'?'Login':'Create account'}</button>
        </form>
        <div className="mt-4">
          <a className="btn w-full bg-red-500" href={googleUrl}>Continue with Google</a>
        </div>
      </div>
    </div>
  );
}
