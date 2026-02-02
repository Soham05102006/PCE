'use client';

import { useState } from 'react';
import { Sparkles, Trash2, Zap, ArrowRight, Info } from 'lucide-react';
import axios from 'axios';

const WASTE_TYPES = [
    { id: 'plastic', name: 'Ocean Plastic', color: 'text-blue-400', subTheme: 'Marine Ecosystem' },
    { id: 'electronics', name: 'E-Waste', color: 'text-purple-400', subTheme: 'Tech Landfill' },
    { id: 'co2', name: 'Industrial Smoke', color: 'text-zinc-400', subTheme: 'Atmospheric Air' },
    { id: 'chemical', name: 'Chemical Runoff', color: 'text-emerald-400', subTheme: 'River Systems' }
];

export default function SimulationLab() {
    const [selectedWaste, setSelectedWaste] = useState(WASTE_TYPES[0]);
    const [loading, setLoading] = useState(false);
    const [explanation, setExplanation] = useState<string | null>(null);

    const handleSimulate = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/ai/explain-concept', {
                wasteType: selectedWaste.name,
                subTheme: selectedWaste.subTheme
            });
            setExplanation(response.data.explanation);
        } catch (error) {
            console.error('Simulation failed:', error);
            setExplanation("The simulation encountered an error. Please ensure the backend is running at http://localhost:5000");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[500px]">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-6 text-zinc-400">
                        <Zap className="w-5 h-5 text-yellow-400" />
                        <span className="uppercase tracking-widest text-xs font-semibold">Anti-Gravity Tool Deployment</span>
                    </div>

                    <h2 className="text-3xl font-bold text-white mb-6">Simulation Lab</h2>

                    <div className="space-y-4 mb-8">
                        <p className="text-zinc-400 text-sm italic">Select a pollutant to analyze and neutralize:</p>
                        <div className="grid grid-cols-2 gap-3">
                            {WASTE_TYPES.map((waste) => (
                                <button
                                    key={waste.id}
                                    onClick={() => setSelectedWaste(waste)}
                                    className={`p-4 rounded-xl border text-left transition-all ${selectedWaste.id === waste.id
                                            ? 'bg-zinc-800 border-zinc-600 ring-2 ring-zinc-500'
                                            : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700'
                                        }`}
                                >
                                    <Trash2 className={`w-5 h-5 mb-2 ${waste.color}`} />
                                    <p className="text-white text-sm font-medium">{waste.name}</p>
                                    <p className="text-zinc-500 text-xs">{waste.subTheme}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleSimulate}
                    disabled={loading}
                    className="w-full py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                    {loading ? "Initializing Anti-Gravity..." : (
                        <>
                            Simulate Neutralization
                            <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-500 via-transparent to-transparent"></div>
                </div>

                <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-center gap-2 mb-6">
                        <Sparkles className="w-5 h-5 text-blue-400" />
                        <h3 className="text-xl font-semibold text-white">AI Analysis Output</h3>
                    </div>

                    {!explanation && !loading && (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <Info className="w-12 h-12 text-zinc-700 mb-4" />
                            <p className="text-zinc-500 max-w-[200px]">
                                Use the Anti-Gravity tool to analyze the conversion process.
                            </p>
                        </div>
                    )}

                    {loading && (
                        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                            <div className="w-12 h-12 border-4 border-zinc-800 border-t-blue-400 rounded-full animate-spin"></div>
                            <p className="text-zinc-400 animate-pulse text-sm">Processing molecular structure...</p>
                        </div>
                    )}

                    {explanation && !loading && (
                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                            <div className="prose prose-invert prose-sm max-w-none space-y-4 text-zinc-300">
                                {explanation.split('\n\n').map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
