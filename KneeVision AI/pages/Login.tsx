import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../services/supabase';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    setLoading(false);

    if (error) {
      setError("Invalid email or password. Please try again.");
    } else {
      navigate('/upload');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Side - Hero Content */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-2xl font-bold mb-8">
            <Activity className="h-8 w-8 text-blue-400" />
            <span>MedAI Imaging</span>
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Advanced Diagnostic <br />
            <span className="text-blue-400">Intelligence Tools</span>
          </h1>
        </div>
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <Zap className="h-8 w-8 text-yellow-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Neural Analysis</h3>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <ShieldCheck className="h-8 w-8 text-emerald-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">HIPAA Secure</h3>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500">Sign in to manage patient scans</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="doctor@koa.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input 
                type="password" required
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Sign In to Dashboard"}
              {!loading && <ArrowRight className="h-5 w-5" />}
            </button>
          </form>

          {/* --- التعديل هنا: إضافة زرار الريجستر --- */}
          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-600 font-bold hover:underline transition-all">
                Create New Account
              </Link>
            </p>
          </div>
          {/* -------------------------------------- */}

        </div>
      </div>
    </div>
  );
};

export default Login;