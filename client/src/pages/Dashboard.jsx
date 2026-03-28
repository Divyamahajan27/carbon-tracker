import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Zap, Printer, Utensils, Car } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [habits, setHabits] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [habitsRes, insightsRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/habits/${user._id}`),
          axios.get(`http://localhost:5000/api/insights/${user._id}`)
        ]);
        setHabits(habitsRes.data);
        setInsights(insightsRes.data.suggestions);
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user._id]);

  if (loading) {
    return <div className="flex justify-center items-center h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div></div>;
  }

  const todayHabit = habits.length > 0 && new Date(habits[0].date).toDateString() === new Date().toDateString() 
    ? habits[0] : null;

  const chartData = [...habits].reverse().map(h => ({
    date: new Date(h.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    co2: h.totalCO2
  }));

  const totalWeekly = habits.slice(0, 7).reduce((acc, curr) => acc + curr.totalCO2, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Welcome back, {user.name}!</h1>
          <p className="text-slate-400">Here's your carbon footprint overview.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">Today's Footprint</p>
              <h3 className="text-3xl font-bold mt-2 text-white">{todayHabit ? todayHabit.totalCO2.toFixed(1) : 0} <span className="text-lg text-slate-500">kg</span></h3>
            </div>
            <div className="p-3 bg-red-500/10 rounded-xl text-red-500"><Activity className="w-6 h-6" /></div>
          </div>
        </div>
        <div className="glass-card p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">7-Day Total</p>
              <h3 className="text-3xl font-bold mt-2 text-white">{totalWeekly.toFixed(1)} <span className="text-lg text-slate-500">kg</span></h3>
            </div>
            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500"><Zap className="w-6 h-6" /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-xl font-display font-bold mb-6">Footprint Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1d24', borderColor: '#ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="co2" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorCo2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col">
          <h3 className="text-xl font-display font-bold mb-4">AI Insights</h3>
          <div className="flex-grow space-y-4 overflow-y-auto">
            {insights.map((insight, idx) => (
              <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/5 flex gap-3">
                <div className="text-primary-400 mt-1">✨</div>
                <p className="text-sm text-slate-300 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
