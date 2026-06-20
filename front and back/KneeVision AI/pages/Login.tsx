import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white flex-col justify-between p-12 relative overflow-hidden">
        
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-2xl font-bold mb-8">
            <Activity className="h-8 w-8 text-blue-400" />
            <span>MedAI Imaging</span>
          </div>
          
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Advanced Diagnostic <br />
            <span className="text-blue-400">Intelligence Tools</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-md leading-relaxed">
            Empower your radiology team with next-generation AI analysis. 
            Detect anomalies faster with our FDA-cleared neural networks.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 relative z-10 mt-12">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <Zap className="h-8 w-8 text-yellow-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Neural Analysis</h3>
            <p className="text-slate-300 text-sm">Real-time processing with 99.8% accuracy on common pathologies.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <ShieldCheck className="h-8 w-8 text-emerald-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">HIPAA Secure</h3>
            <p className="text-slate-300 text-sm">Enterprise-grade encryption and compliance built-in from the core.</p>
          </div>
        </div>

        <div className="text-slate-400 text-sm relative z-10">
          © 2024 MedAI Imaging Systems Inc.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500">Access your secure imaging portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                defaultValue="doctor@medai.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="name@hospital.com"
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Forgot password?</a>
              </div>
              <input 
                type="password" 
                defaultValue="password123"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 group"
            >
              Sign In to Dashboard
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-600 font-bold hover:underline">Request Access</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;