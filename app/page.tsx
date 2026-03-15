'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn, signUp } from '@/services/supabase';
import { Zap, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await signUp(email, password);
        alert('Check your email to verify!');
      } else {
        await signIn(email, password);
        router.push('/dashboard');
      }
    } catch (error: any) {
      alert(error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0d0d12] flex flex-col">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-60 h-60 bg-[#6366f1]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-[#8b5cf6]/20 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        {/* Logo & Title */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center shadow-lg" style={{ boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)' }}>
            <Zap size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Task App</h1>
          <p className="text-zinc-500 mt-2">Your personal productivity coach</p>
        </div>

        {/* Auth Card */}
        <div className="w-full max-w-sm animate-slide-up">
          <div className="bg-[#18181f] border border-white/5 rounded-3xl p-6 space-y-4">
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium ml-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1f1f2a] text-white rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#6366f1]/50 border border-transparent focus:border-[#6366f1]/30 transition-all mt-1"
              />
            </div>
            
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1f1f2a] text-white rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#6366f1]/50 border border-transparent focus:border-[#6366f1]/30 transition-all mt-1"
              />
            </div>

            <button
              onClick={handleAuth}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white font-semibold rounded-2xl p-4 hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span>Loading...</span>
              ) : (
                <>
                  {isSignUp ? 'Create Account' : 'Sign In'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="w-full text-zinc-500 text-sm hover:text-white transition py-2"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

          {/* Demo button */}
          <button
            onClick={() => router.push('/dashboard')}
            className="w-full mt-6 text-zinc-600 text-sm hover:text-zinc-400 transition flex items-center justify-center gap-2"
          >
            Try Demo
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
