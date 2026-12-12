import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Zap, Leaf, Wallet, Wrench, Users, ShieldCheck, Target, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoVisualizer } from '../components/VideoVisualizer';

const Strategic = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-[#050505] min-h-screen pt-24 pb-20 overflow-x-hidden text-white"
        >
            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <VideoVisualizer src="/videos/energy.mp4" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-[2]" />
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
                    >
                        Strategic Optimization
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
                    >
                        Complexity into Clarity
                    </motion.p>
                </div>
            </section>

            <section className="container mx-auto px-6 md:px-16 -mt-20 relative z-20">
                <div className="bg-[#111] border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-amber-500">The Challenge</h2>
                            <p className="text-gray-300 leading-relaxed text-lg mb-6">
                                Leadership in complex industries requires making high-stakes decisions under uncertainty. Whether allocating capital, managing energy portfolios, or planning workforce capacity, the number of variables often exceeds human intuition.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                Optimization provides a framework for these decisions. It allows you to model your entire system, stress-test your assumptions, and identify the strategies that remain robust across different future scenarios.
                            </p>
                        </div>
                        <div className="bg-amber-900/10 p-8 rounded-3xl border border-amber-500/20">
                            <h3 className="text-xl font-bold mb-4 text-white">Decision Support</h3>
                            <p className="text-gray-400 mb-6">Mathematical modeling answers the critical "What If" questions of strategy</p>
                            <div className="space-y-4">
                                {[
                                    "Optimal Capital Allocation",
                                    "Energy Portfolio Management",
                                    "Long-Term Capacity Planning",
                                    "Risk & Resilience Modeling",
                                    "Workforce Strategy"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center space-x-3 text-sm font-mono text-amber-400">
                                        <Check size={16} />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Domains Section */}
            <section className="container mx-auto px-6 md:px-16 py-32">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"> Strategic Application Domains</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Energy Systems */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-amber-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-amber-900/20 flex items-center justify-center text-amber-500 mb-8 group-hover:scale-110 transition-transform">
                            <Zap size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Energy Systems</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Transforming energy from a cost center into a managed portfolio.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-amber-500/80 mb-2 block">Optimizes</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-amber-500/30">
                                    <p>Peak shaving & load shifting</p>
                                    <p>Procurement strategy mixing</p>
                                    <p>Renewable integration stability</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Capital Allocation */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-blue-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-blue-900/20 flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform">
                            <Wallet size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Capital Allocation</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Directing limited funds to the highest-value opportunities.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-500/80 mb-2 block">Decides</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-blue-500/30">
                                    <p>Portfolio selection constraints</p>
                                    <p>Risk-adjusted return maximization</p>
                                    <p>Project timing and sequencing</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Risk & Resilience */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-red-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-red-900/20 flex items-center justify-center text-red-500 mb-8 group-hover:scale-110 transition-transform">
                            <ShieldCheck size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Risk Modeling</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Quantifying exposure to make informed hedging decisions.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-red-500/80 mb-2 block">Analyses</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-red-500/30">
                                    <p>Supply chain disruption impact</p>
                                    <p>Financial exposure scenarios</p>
                                    <p>Robustness of current plans</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sustainability */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-emerald-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-900/20 flex items-center justify-center text-emerald-500 mb-8 group-hover:scale-110 transition-transform">
                            <Leaf size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Sustainability Targets</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Finding the cost-optimal path to net-zero or regulation compliance.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-emerald-500/80 mb-2 block">Balances</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-emerald-500/30">
                                    <p>Cost vs Carbon trade-offs</p>
                                    <p>Energy mix optimization</p>
                                    <p>Waste reduction logistics</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Workforce Planning */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-pink-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-pink-900/20 flex items-center justify-center text-pink-500 mb-8 group-hover:scale-110 transition-transform">
                            <Users size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Workforce Capacities</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Planning human resources over long horizons.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-pink-500/80 mb-2 block">Plans</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-pink-500/30">
                                    <p>Hiring and training schedules</p>
                                    <p>Shift pattern efficiency</p>
                                    <p>Skill gap closure</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Asset Management */}
                    <div className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-purple-500/30 transition-all duration-500">
                        <div className="w-14 h-14 rounded-2xl bg-purple-900/20 flex items-center justify-center text-purple-500 mb-8 group-hover:scale-110 transition-transform">
                            <Wrench size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Asset Strategies</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Maximizing the lifecycle value of physical infrastructure.</p>
                        <div className="space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-purple-500/80 mb-2 block">Optimizes</span>
                                <div className="text-sm text-gray-300 space-y-2 pl-4 border-l border-purple-500/30">
                                    <p>Maintenance vs Replacement</p>
                                    <p>Spare parts network locations</p>
                                    <p>Downtime coordination</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Strategic Capability Section */}
            <section className="bg-white/5 py-24 mb-24">
                <div className="container mx-auto px-6 md:px-16 text-center max-w-4xl">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8">Optimization as a Governance Tool</h2>
                    <p className="text-xl text-gray-300 leading-relaxed mb-10">
                        In many organizations, strategic decisions are siloed. Optimization binds them together with data.
                        It forces specific definition of objectives and constraints, creating a single source of truth for executive planning.
                    </p>
                    <div className="inline-block p-6 border border-amber-500/30 rounded-2xl bg-amber-500/5">
                        <span className="block text-amber-400 font-bold tracking-widest uppercase text-sm mb-2">Value Add</span>
                        <span className="text-2xl font-serif italic text-white">Moving from "I think" to "The model shows X under scenario Y."</span>
                    </div>
                </div>
            </section>

            {/* What Optimization Provides */}
            <section className="container mx-auto px-6 md:px-16 mb-32">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 border-b border-white/10 pb-6">Impact Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { title: "Cost Efficiency", items: ["Energy spend reduction", "Capital avoidance", "Waste minimization"] },
                        { title: "Risk Mitigation", items: ["Exposure quantification", "Resilient network design", "Contingency planning"] },
                        { title: "Strategic Agility", items: ["Faster scenario evaluation", "Adaptability to regulation", "Market response"] },
                        { title: "Resource Focus", items: ["Allocation to high yield", "Deprioritization of low value", "Asset utilization"] }
                    ].map((sector, idx) => (
                        <div key={idx} className="p-6">
                            <h4 className="text-lg font-bold text-amber-400 mb-4 uppercase tracking-wider">{sector.title}</h4>
                            <div className="space-y-2">
                                {sector.items.map((item, i) => (
                                    <p key={i} className="text-gray-400 text-sm border-l-2 border-white/10 pl-3">{item}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* How I Work */}
            <section className="container mx-auto px-6 md:px-16 mb-24">
                <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <div className="flex items-center space-x-4 mb-6 text-amber-500">
                                <h2 className="text-4xl md:text-5xl font-bold text-white">How I Create Impact</h2>
                            </div>
                            <p className="text-xl text-gray-300 leading-relaxed mb-8">
                                I work with leadership teams to structure their hardest problems into solvable models.
                                This turns abstract strategy into concrete, quantitative roadmaps.
                            </p>
                            <Link to="/contact" className="inline-flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105">
                                <span>Start a conversation</span>
                                <ArrowLeft className="rotate-180" size={18} />
                            </Link>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-200">The Process</h3>
                            <div className="space-y-4">
                                {[
                                    "Define the objective function (what is 'good'?)",
                                    "Map the hard constraints (what is impossible?)",
                                    "Quantify uncertainties (what is unknown?)",
                                    "Develop the decision engine",
                                    "Visualize scenarios and trade-offs"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start space-x-3 text-gray-400">
                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                        <span>{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Nav */}
            <div className="fixed bottom-8 left-8 z-50">
                <Link to="/" className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                    <ArrowLeft size={16} />
                    <span>Back to Home</span>
                </Link>
            </div>

        </motion.div>
    );
};

export default Strategic;
