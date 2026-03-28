import React, { useState } from 'react';
import axios from 'axios';
import { Leaf, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/login', { name, college });
      if (res.data.success) {
        onLogin(res.data.user);
      }
    } catch (error) {
      console.error(error);
      alert('Login failed. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="glass-card w-full max-w-md p-8 animate-slide-up">
        <div className="flex justify-center mb-6">
          <div className="bg-primary-500/10 p-4 rounded-full">
            <Leaf className="w-10 h-10 text-primary-500" />
          </div>
        </div>
        <h2 className="text-3xl font-display font-bold text-center mb-2">Join EcoTracker</h2>
        <p className="text-slate-400 text-center mb-8">Start tracking your carbon footprint today.</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
            <input 
              type="text" 
              required
              className="input-field"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">College/University</label>
            <input 
              type="text" 
              required
              className="input-field"
              placeholder="e.g. MIT"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full mt-4"
          >
            {loading ? 'Entering...' : 'Get Started'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
