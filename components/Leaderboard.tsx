'use client';

import { useEffect, useState } from 'react';
import { Trophy, Leaf, Globe, TrendingUp } from 'lucide-react';
import axios from 'axios';

export default function Leaderboard() {
    const [stats, setStats] = useState<any>(null);
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, projectsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/leaderboard/stats'),
                    axios.get('http://localhost:5000/api/leaderboard/top')
                ]);
                setStats(statsRes.data.stats);
                setProjects(projectsRes.data.projects);
            } catch (error) {
                console.error('Failed to fetch leaderboard data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl group hover:border-emerald-500/50 transition-all">
                    <Globe className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                    <p className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-black mb-1">Total Carbon Credits</p>
                    <h3 className="text-4xl font-black text-white">{stats?.totalCarbonCredits || "5,420"}</h3>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl group hover:border-blue-500/50 transition-all">
                    <Leaf className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                    <p className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-black mb-1">Community Projects</p>
                    <h3 className="text-4xl font-black text-white">{stats?.totalProjects || "47"}</h3>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl group hover:border-purple-500/50 transition-all">
                    <TrendingUp className="w-10 h-10 text-purple-400 mb-6 group-hover:scale-110 transition-transform" />
                    <p className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-black mb-1">Average Impact</p>
                    <h3 className="text-4xl font-black text-white">82%</h3>
                </div>
            </div>

            <div>
                <div className="flex items-center gap-3 mb-8">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">Eco-Innovation Leaderboard</h2>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-zinc-900/50 text-zinc-500 text-xs uppercase tracking-[0.1em] font-black">
                                <th className="px-8 py-5">Rank</th>
                                <th className="px-8 py-5">Engineering Project</th>
                                <th className="px-8 py-5">Architect</th>
                                <th className="px-8 py-5 text-right">Credits</th>
                                <th className="px-8 py-5 text-right">Rating</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {projects.map((project, index) => (
                                <tr key={project.id} className="group hover:bg-zinc-900/30 transition-colors">
                                    <td className="px-8 py-6 font-mono text-zinc-600 font-bold">0{index + 1}</td>
                                    <td className="px-8 py-6">
                                        <p className="text-white font-bold mb-1">{project.title}</p>
                                        <p className="text-zinc-500 text-xs">{new Date(project.created_at).toLocaleDateString()}</p>
                                    </td>
                                    <td className="px-8 py-6 text-zinc-400">{project.user_name}</td>
                                    <td className="px-8 py-6 text-right font-mono text-blue-400">+{project.carbon_credits}</td>
                                    <td className="px-8 py-6 text-right">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${project.sustainability_rating > 90
                                                ? 'bg-emerald-500/20 text-emerald-400'
                                                : 'bg-zinc-800 text-zinc-400'
                                            }`}>
                                            {project.sustainability_rating}%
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
