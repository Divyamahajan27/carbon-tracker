import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trophy, Medal } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/leaderboard');
        setLeaders(res.data);
      } catch (error) {
        console.error("Error fetching leaderboard", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-[60vh]"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div></div>;
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-block bg-yellow-500/10 p-4 rounded-full mb-4">
          <Trophy className="w-12 h-12 text-yellow-500" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-3">Campus Champions</h1>
        <p className="text-slate-400">Top students minimizing their carbon footprint.</p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Rank</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Student</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">College</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Avg CO2 (kg)</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((leader, index) => (
                <tr key={index} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6">
                    {index === 0 && <Medal className="w-6 h-6 text-yellow-400" />}
                    {index === 1 && <Medal className="w-6 h-6 text-slate-400" />}
                    {index === 2 && <Medal className="w-6 h-6 text-orange-400" />}
                    {index > 2 && <span className="font-bold text-slate-500 ml-2">#{index + 1}</span>}
                  </td>
                  <td className="py-4 px-6 font-medium text-white">{leader.name}</td>
                  <td className="py-4 px-6 text-slate-400">{leader.college}</td>
                  <td className="py-4 px-6">
                    <span className="bg-primary-500/10 text-primary-400 py-1 px-3 rounded-full font-bold">
                      {leader.avgCO2.toFixed(2)}
                    </span>
                  </td>
                </tr>
              ))}
              {leaders.length === 0 && (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-slate-400">No data available yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
