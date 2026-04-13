'use client';

import React from 'react';

export default function HelloWorld() {
  const handleClick = () => {
    alert('Hello World!');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] text-[#1E293B]">
      <div className="text-center space-y-6 p-8 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl max-w-md w-full">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mx-auto">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        
        <h1 className="text-4xl font-black tracking-tight text-gray-900">
          Hello World
        </h1>
        
        <p className="text-gray-500 font-medium">
          Welcome to your new page. Click the button below to see an alert.
        </p>

        <button 
          onClick={handleClick}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
        >
          Show Alert
        </button>
      </div>
      
      <footer className="absolute bottom-8 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        Built with Gemini CLI
      </footer>
    </div>
  );
}
