"use client";
import React, { useState } from 'react';

export default function LoginPage() {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Attempting login with:", formData);
    // This is where your fetch() to Django will go
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">Cadenza</h1>
          <p className="text-gray-500 mt-2 font-medium">Digital Music Ecosystem</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Username</label>
            <input 
              type="text" 
              required
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Enter your username"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Password</label>
            <input 
              type="password" 
              required
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 font-bold shadow-md transform active:scale-[0.98] transition"
          >
            Login
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-600 text-sm">
            New to Cadenza Connect?{" "}
            <a 
              href="/register" 
              className="text-blue-600 hover:text-blue-800 font-bold underline-offset-4 hover:underline"
            >
              Create an account
            </a>
          </p>
        </div>
      </div>
      
      <p className="mt-8 text-gray-400 text-xs text-center">
        © 2026 Cadenza Connect Project. Managed by DeKUT Students.
      </p>
    </div>
  );
}