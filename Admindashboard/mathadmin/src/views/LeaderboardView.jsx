import React, { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../api/client';
import { Trophy, Medal, Award, Zap, Percent, Star, Users } from 'lucide-react';

export default function LeaderboardView() {
  const [category, setCategory] = useState('Student');
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchLeaderboard(category)
      .then(res => {
        if (res.success) setRankings(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="card-eq p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-0">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-xs">
            <Trophy className="w-8 h-8 text-amber-300" />
          </div>
          <div>
            <h2 className="text-xl font-black">EquiX Global Mathematics Leaderboard</h2>
            <p className="text-xs text-blue-100 mt-0.5">Rankings based on XP, average score, problem accuracy, and learning streaks.</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 p-1 bg-white border border-gray-200 rounded-2xl w-max">
        {['Student', 'Faculty', 'Department'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
              category === cat 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Top {cat}s
          </button>
        ))}
      </div>

      {/* Leaderboard Ranks Table */}
      <div className="card-eq overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 text-center">Rank</th>
                <th className="py-3.5 px-4">{category} Name</th>
                <th className="py-3.5 px-4">Category / Group</th>
                <th className="py-3.5 px-4">Total XP</th>
                <th className="py-3.5 px-4">Average Score</th>
                <th className="py-3.5 px-4">Accuracy</th>
                <th className="py-3.5 px-4">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr><td colSpan="7" className="p-8 text-center text-gray-500">Loading Rankings...</td></tr>
              ) : rankings.map((item) => (
                <tr key={item.id} className={`hover:bg-blue-50/40 transition-colors ${item.rank <= 3 ? 'bg-amber-50/30' : ''}`}>
                  <td className="py-3.5 px-4 text-center">
                    <div className={`w-8 h-8 rounded-xl font-black text-xs mx-auto flex items-center justify-center shadow-xs ${
                      item.rank === 1 ? 'bg-amber-400 text-amber-950 border border-amber-300' :
                      item.rank === 2 ? 'bg-slate-300 text-slate-900' :
                      item.rank === 3 ? 'bg-orange-300 text-orange-950' : 'bg-gray-100 text-gray-700'
                    }`}>
                      #{item.rank}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-gray-900 flex items-center gap-2">
                    {item.rank === 1 && <Trophy className="w-4 h-4 text-amber-500" />}
                    {item.entity_name}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-gray-600">{item.entity_type}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                      {item.xp.toLocaleString()} XP
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-black text-emerald-600">{item.average_score}%</td>
                  <td className="py-3.5 px-4 font-bold text-gray-800">{item.accuracy_rate}%</td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-amber-600 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {item.streak} Days
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
