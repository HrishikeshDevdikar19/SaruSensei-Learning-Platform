import React from 'react';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 border-b border-slate-200"
      style={{ backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Section */}
        <button 
          onClick={() => navigate('/dashboard')} 
          className="flex items-center gap-3 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-lg p-1 -ml-1"
        >
          <span className="text-2xl" aria-hidden="true">🐒</span>
          <span className="text-lg font-bold text-slate-900 tracking-tight">SaruSensei</span>
        </button>

        {/* User Section */}
        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-semibold text-slate-900 leading-tight">
                {user.displayName || 'Explorer'}
              </span>
              <span className="text-xs text-slate-500 font-medium">Student</span>
            </div>
            
            {user.photoURL ? (
              <img 
                src={user.photoURL} 
                alt={`${user.displayName}'s profile`} 
                className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100" 
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-sm font-bold text-brand-700 ring-2 ring-slate-100">
                {user.displayName ? user.displayName[0].toUpperCase() : 'U'}
              </div>
            )}
            
            <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block" />
            
            <button 
              onClick={logout} 
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500" 
              aria-label="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;
