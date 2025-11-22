import React from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import { useUser } from './store/useUser';
import { isAuthed, logout } from './lib/auth';

import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import Quiz from './pages/Quiz';
import Notes from './pages/Notes';
import Flashcards from './pages/Flashcards';
import Focus from './pages/Focus';
import Doubts from './pages/Doubts';
import ChatBuddy from './pages/ChatBuddy';
import ExamAnalyzer from './pages/ExamAnalyzer';
import Bookmarks from './pages/Bookmarks';
import Auth from './pages/Auth';

function Layout({ children }) {
  const nav = useNavigate();
  const authed = isAuthed();
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white shadow p-4 hidden md:block">
        <h1 className="text-2xl font-bold mb-4">Smart Study</h1>
        <nav className="nav flex-col">
          <Link to="/">Dashboard</Link>
          <Link to="/planner">Planner</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/flashcards">Flashcards</Link>
          <Link to="/focus">Focus</Link>
          <Link to="/doubts">Doubt Solver</Link>
          <Link to="/chat">Study Buddy</Link>
          <Link to="/exam">Exam Analyzer</Link>
          <Link to="/bookmarks">Bookmarks</Link>
        </nav>
        <div className="mt-6">
          {authed ? (
            <button className="btn" onClick={() => { logout(); nav('/auth'); }}>Logout</button>
          ) : (
            <Link className="btn" to="/auth">Login</Link>
          )}
        </div>
      </aside>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}

function Private({ children }) {
  return isAuthed() ? children : <Navigate to="/auth" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<Auth/>} />
      <Route path="/" element={<Layout><Private><Dashboard/></Private></Layout>} />
      <Route path="/planner" element={<Layout><Private><Planner/></Private></Layout>} />
      <Route path="/quiz" element={<Layout><Private><Quiz/></Private></Layout>} />
      <Route path="/notes" element={<Layout><Private><Notes/></Private></Layout>} />
      <Route path="/flashcards" element={<Layout><Private><Flashcards/></Private></Layout>} />
      <Route path="/focus" element={<Layout><Private><Focus/></Private></Layout>} />
      <Route path="/doubts" element={<Layout><Private><Doubts/></Private></Layout>} />
      <Route path="/chat" element={<Layout><Private><ChatBuddy/></Private></Layout>} />
      <Route path="/exam" element={<Layout><Private><ExamAnalyzer/></Private></Layout>} />
      <Route path="/bookmarks" element={<Layout><Private><Bookmarks/></Private></Layout>} />
    </Routes>
  );
}
