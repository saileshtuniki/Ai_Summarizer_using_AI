import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, LogOut, History, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <div className="w-full max-w-6xl glass rounded-2xl px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-purple-600 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Brain className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            AI Summarizer
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {token ? (
            <>
              <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors flex items-center gap-2">
                <History size={18} />
                Dashboard
              </Link>
              <button 
                onClick={handleLogout}
                className="btn-secondary !px-4 !py-2 text-sm"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white transition-colors">
                Login
              </Link>
              <Link to="/register" className="btn-primary !px-6 !py-2 text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
