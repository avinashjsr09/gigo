import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import InstagramSidebar from './components/InstagramSidebar';

// GIGO Pages
import ReelFeed from './components/ReelFeed';
import Discovery from './pages/Discovery';
import CreatorProfile from './pages/CreatorProfile';
import Messages from './pages/Messages';
import Quotes from './pages/Quotes';
import GigoPro from './pages/GigoPro';
import RecruiterPortal from './pages/RecruiterPortal';
import PromotedReels from './pages/PromotedReels';
import Login from './pages/Login';
import Register from './pages/Register';

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 flex flex-row">
      {/* Instagram Web Left Sidebar Navigation */}
      <InstagramSidebar />

      {/* Main Content Body */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 w-full overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* GIGO App Routes */}
          <Route path="/" element={<MainLayout><ReelFeed /></MainLayout>} />
          <Route path="/explore" element={<MainLayout><Discovery /></MainLayout>} />
          <Route path="/profile/:id" element={<MainLayout><CreatorProfile /></MainLayout>} />
          <Route path="/messages" element={<MainLayout><Messages /></MainLayout>} />
          <Route path="/quotes" element={<MainLayout><Quotes /></MainLayout>} />
          <Route path="/pro" element={<MainLayout><GigoPro /></MainLayout>} />
          <Route path="/recruiter" element={<MainLayout><RecruiterPortal /></MainLayout>} />
          <Route path="/promoted" element={<MainLayout><PromotedReels /></MainLayout>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
