'use client';

import { useState } from 'react';
import { Cpu, FileText, Send, Loader2, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

export default function AIArchitect() {
    const [idea, setIdea] = useState('');
    const [loading, setLoading] = useState(false);
    const [blueprint, setBlueprint] = useState<any>(null);

    const generateBlueprint = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!idea) return;

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/ai/generate-blueprint', { idea });
            setBlueprint(response.data.blueprint);
        } catch (error) {
            console.error('Failed to generate blueprint:', error);
            alert("Ensure backend is running at http://localhost:5000");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-3xl p-10">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-4">
                        <Cpu className="w-6 h-6 text-emerald-400" />
                        <h2 className="text-4xl font-black text-white tracking-tight uppercase">AI Architect</h2>
                    </div>
                    <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                        Input your abstract environmental sustainability idea. Our AI will draft a complete engineering blueprint, structure, and impact analysis.
                    </p>

                    <form onSubmit={generateBlueprint} className="relative group">
                        <textarea
                            value={idea}
                            onChange={(e) => setIdea(e.target.value)}
                            placeholder="e.g., A system to collect morning dew and convert it into irrigation water using Peltier elements..."
                            className="w-full bg-zinc-950/50 border-2 border-zinc-700/50 rounded-2xl p-6 text-white text-lg placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-all min-h-[150px] resize-none"
                        />
                        <button
                            type="submit"
                            disabled={loading || !idea}
                            className="absolute bottom-4 right-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                            Design Blueprint
                        </button>
                    </form>
                </div>
            </div>

            {blueprint && (
                <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
                        <div className="bg-emerald-500/10 border-b border-zinc-800 p-6 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <FileText className="w-5 h-5 text-emerald-400" />
                                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{blueprint.title || "Generated Project"}</h3>
                            </div>
                            <span className="bg-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-full border border-emerald-500/30">
                                {blueprint.difficulty || "Intermediate"} Level
                            </span>
                        </div>

                        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <section>
                                    <h4 className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-3">Project Overview</h4>
                                    <p className="text-zinc-200 text-lg leading-relaxed">{blueprint.overview}</p>
                                </section>

                                <section>
                                    <h4 className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-4">Implementation Roadmap</h4>
                                    <div className="space-y-4">
                                        {blueprint.implementationSteps?.map((s: any, i: number) => (
                                            <div key={i} className="flex gap-4 p-4 bg-zinc-950/50 rounded-xl border border-zinc-800">
                                                <div className="flex-shrink-0 w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center text-emerald-400 font-mono font-bold">
                                                    {i + 1}
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold">{s.title}</p>
                                                    <p className="text-zinc-400 text-sm">{s.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                                    <h4 className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-4">Impact Score</h4>
                                    <div className="flex items-end gap-3 mb-6">
                                        <span className="text-6xl font-black text-white">{blueprint.environmentalImpact?.sustainabilityScore || 85}</span>
                                        <span className="text-emerald-400 text-lg mb-2 font-bold">/100</span>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-zinc-500">Carbon Saved</span>
                                            <span className="text-emerald-400">{blueprint.environmentalImpact?.carbonReduction}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-zinc-500">Waste Reduct.</span>
                                            <span className="text-emerald-400">{blueprint.environmentalImpact?.wasteReduction}</span>
                                        </div>
                                        <div className="w-full h-2 bg-zinc-800 rounded-full mt-4 overflow-hidden">
                                            <div
                                                className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                                                style={{ width: `${blueprint.environmentalImpact?.sustainabilityScore}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                                    <h4 className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-4">Resource List</h4>
                                    <ul className="space-y-2">
                                        {blueprint.requiredSensors?.map((sensor: any, i: number) => (
                                            <li key={i} className="flex items-center gap-2 text-zinc-300 text-sm">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                {sensor.name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
