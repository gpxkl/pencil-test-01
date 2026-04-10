'use client';

import React from 'react';
import { Mail, Lock, ShieldCheck, Github } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 md:p-12">
        {/* Logo/Icon section */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#111827] mb-2">Welcome back</h1>
          <p className="text-[#6B7280] text-center">Enter your credentials to access your account</p>
        </div>

        {/* Form section */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[#374151]" htmlFor="email">
              Email address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-[#9CA3AF] group-focus-within:text-[#2563EB] transition-colors" />
              </div>
              <input
                id="email"
                type="email"
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5E7EB] rounded-xl text-[#111827] placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] outline-none transition-all"
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-[#374151]" htmlFor="password">
                Password
              </label>
              <a href="#" className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors">
                Forgot password?
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-[#9CA3AF] group-focus-within:text-[#2563EB] transition-colors" />
              </div>
              <input
                id="password"
                type="password"
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5E7EB] rounded-xl text-[#111827] placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <Link
            href="/"
            className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all transform active:scale-[0.98] flex items-center justify-center"
          >
            Sign In
          </Link>
        </form>

        {/* Separator */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E5E7EB]"></div>
          </div>
          <div className="relative flex justify-center text-sm uppercase">
            <span className="px-3 bg-white text-[#9CA3AF] font-medium tracking-wider">Or continue with</span>
          </div>
        </div>

        {/* Social logins */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-3 border border-[#E5E7EB] rounded-xl font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-all active:scale-[0.98]">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-3 border border-[#E5E7EB] rounded-xl font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-all active:scale-[0.98]">
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-[#6B7280]">
            Don&apos;t have an account?{' '}
            <a href="#" className="font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
