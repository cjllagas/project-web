import { supabase } from '../supabaseClient.js';
import React from 'react';

export default function ForgotPassword({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-gray-800 w-full max-w-md">
        <h2 className="text-xl font-bold text-yellow-500 mb-4">Reset Password</h2>
        <input type="text" placeholder="Email or Phone" className="w-full bg-black p-3 rounded-lg border border-gray-800 mb-4" />
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="text-gray-400">Cancel</button>
          <button className="bg-yellow-600 px-4 py-2 rounded-lg text-black font-bold">Send</button>
        </div>
      </div>
    </div>
  );
}