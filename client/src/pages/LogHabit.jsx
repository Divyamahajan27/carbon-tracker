import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Car, Utensils, Printer, Zap } from 'lucide-react';

const LogHabit = ({ user }) => {
  const [formData, setFormData] = useState({
    commute: 'walk',
    meal: 'veg',
    printing: 0,
    electricity: 0
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/habits', {
        userId: user._id,
        ...formData
      });
      navigate('/');
    } catch (error) {
      console.error(error);
      alert('Failed to log habits');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <div className="glass-card p-8">
        <h2 className="text-3xl font-display font-bold mb-2">Log Daily Habits</h2>
        <p className="text-slate-400 mb-8">Tell us what you did today. Be honest!</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Car className="w-5 h-5" /></div>
              <h3 className="font-semibold text-lg">Commute</h3>
            </div>
            <select name="commute" value={formData.commute} onChange={handleChange} className="input-field">
              <option value="none">Did not commute</option>
              <option value="walk">Walk (0 kg)</option>
              <option value="cycle">Cycle (0 kg)</option>
              <option value="bus">Bus (0.8 kg)</option>
              <option value="bike">Motorbike (1.2 kg)</option>
              <option value="auto">Auto Rickshaw (1.5 kg)</option>
              <option value="car">Car (2.4 kg)</option>
            </select>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-500/20 text-orange-400 rounded-lg"><Utensils className="w-5 h-5" /></div>
              <h3 className="font-semibold text-lg">Diet</h3>
            </div>
            <select name="meal" value={formData.meal} onChange={handleChange} className="input-field">
              <option value="veg">Vegetarian (0.5 kg)</option>
              <option value="chicken">Chicken (1.5 kg)</option>
              <option value="mixed">Mixed/Fish (2.0 kg)</option>
              <option value="beef">Beef (3.0 kg)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><Printer className="w-5 h-5" /></div>
                <h3 className="font-semibold text-lg">Printing</h3>
              </div>
              <label className="text-sm text-slate-400 mb-2 block">Pages printed</label>
              <input 
                type="number" 
                name="printing" 
                min="0"
                value={formData.printing} 
                onChange={handleChange} 
                className="input-field" 
              />
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg"><Zap className="w-5 h-5" /></div>
                <h3 className="font-semibold text-lg">Electricity</h3>
              </div>
              <label className="text-sm text-slate-400 mb-2 block">Units (kWh) used</label>
              <input 
                type="number" 
                name="electricity" 
                min="0"
                step="0.1"
                value={formData.electricity} 
                onChange={handleChange} 
                className="input-field" 
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-4 py-4 text-lg">
            {loading ? 'Saving...' : 'Calculate & Save Footprint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LogHabit;
