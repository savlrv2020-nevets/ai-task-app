'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn, signUp } from '@/services/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async () => {
    if (!email || !password) {
      alert('Please fill in all fields');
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

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🦀</div>
          <h1 className="text-3xl font-bold text-white">AI Task App</h1>
          <p className="text-gray-400 mt-2">Your personal productivity coach</p>
        </div>

        <div className="bg-[#2a2a4e] rounded-2xl p-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#1a1a2e] text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-[#6366f1]"
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#1a1a2e] text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-[#6366f1]"
          />

          <button
            onClick={handleAuth}
            disabled={loading}
            className="w-full bg-[#6366f1] text-white font-semibold rounded-xl p-4 hover:bg-[#5558e3] transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
          </button>

          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="w-full text-gray-400 p-2 hover:text-white transition"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

        {/* Demo button */}
        <button
          onClick={() => router.push('/dashboard')}
          className="w-full mt-4 text-gray-500 text-sm hover:text-gray-300 transition"
        >
          Try Demo →
        </button>
      </div>
    </div>
  );
}
