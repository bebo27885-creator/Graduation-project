import React from 'react';
import { registerUser } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, ArrowRight, UserPlus } from 'lucide-react';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [email,setEmail]=React.useState("");
  const [password,setPassword]=React.useState("");
  const handleRegister =async (e: React.FormEvent) => {
    e.preventDefault();
    const userData={
      email:email,
      password:password
    };
    try{
        const response=await registerUser(userData);
        console.log("done",response);
    navigate('/upload');
    } catch (error){
     console.error("not rapt",error);
     alert("open the server py");
    }
    
  };

 return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row max-w-4xl">
        {/* الجزء الخاص بالفورم */}
        <div className="w-full p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
            <p className="text-slate-500 mt-2">Join our medical community today</p>
          </div>

          {/* 1. ضفنا onSubmit هنا عشان ينادي على الفانكشن لما تدوس على الزرار */}
          <form onSubmit={handleRegister} className="space-y-6">
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Medical License ID</label>
              <input 
                type="text" 
                required
                // 2. ربطنا الـ input بالـ email state
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="MD-12345678"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                // 3. ربطنا الـ input بالـ password state
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 group mt-4"
            >
              Create Account
              <UserPlus className="h-5 w-5" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500">
              Already have an account?{' '}
              <Link to="/" className="text-blue-600 font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;