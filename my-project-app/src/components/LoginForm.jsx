import { supabase } from '../supabaseClient.js';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ onForgotClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!supabase) throw new Error("Supabase is not connected!");

      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(), 
        password: password,
      });

      if (authError) throw authError;

      // Role Check
      const { data: adminData } = await supabase
        .from('Admins') 
        .select('*')
        .eq('admin_id', authData.user.id)
        .single();

      if (adminData) {
        alert("Welcome back, Admin!");
        navigate('/AdminDashboard'); 
      } else {
        alert("Login Successful!");
        navigate('/ClientDashboard'); 
      }

    } catch (error) {
      alert("Login Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // COMMON CLASSES (Same as Sign Up for consistency)
  const inputClass = "w-full bg-[#FAF9F6] border border-[#E5E1DA] p-3 rounded-lg outline-none focus:border-[#D4AF37] text-slate-800 text-sm transition-all placeholder:text-slate-300";
  const labelClass = "text-[10px] font-black text-black uppercase tracking-widest mb-1.5 block";

  return (
    <div className="bg-white p-6 rounded-2xl w-full max-w-sm mx-auto shadow-2xl">
      <form onSubmit={handleLogin} className="space-y-5">
        
        {/* Email Field */}
        <div>
          <label className={labelClass}>Email Address</label>
          <input 
            type="email" 
            required
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        
        {/* Password Field */}
        <div className="relative">
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-[10px] font-black text-black uppercase tracking-widest block">
              Password
            </label>
            <button 
              type="button"
              onClick={onForgotClick}
              className="text-[9px] font-bold text-[#D4AF37] hover:text-black uppercase tracking-tighter transition-colors"
            >
              Forgot?
            </button>
          </div>
          <input 
            type="password" 
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Submit Button - Saktong Gold base sa screenshot mo */}
        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-[#D4AF37] hover:bg-black text-white py-4 rounded-xl font-black text-[12px] mt-4 transition-all active:scale-[0.96] disabled:opacity-50 shadow-lg shadow-yellow-900/10 uppercase tracking-[0.2em]"
        >
          {loading ? "LOGGING IN..." : "LOG IN"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;