import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MapPin, Truck, Globe, Clock, Navigation, BarChart3, TrendingUp, DollarSign, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoVisualizer } from '../components/VideoVisualizer';
import { OptimizationModelVisualizer } from '../components/OptimizationModelVisualizer';

const Logistics = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-[#050505] min-h-screen pt-24 pb-20 overflow-x-hidden text-white"
        >
            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden flex items-center justify-center mb-24">
                <div className="absolute inset-0 z-0">
                    <VideoVisualizer src="/videos/logistics.mp4" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-[2]" />
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
                    >
                        Routing & Network Optimization
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
                    >
                        Structuring the complex logic of movement with mathematical precision.
                    </motion.p>
                </div>
            </section>

            {/* Optimization Framework Section */}
            <section className="py-24 bg-[#050505] relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            The Optimization Framework
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
                            Most logistics problems are solved by addressing five critical components.
                            I structure every engagement by rigorously defining these layers to build models that match reality.
                        </p>
                    </div>

                    <OptimizationModelVisualizer steps={[
                        {
                            id: 'problem',
                            title: 'Problem Definition',
                            description: 'Translating amorphous operational pain points into a solvable mathematical statement.',
                            color: '#ef4444',
                            twColor: 'red',
                            details: [
                                'Identify key inefficiencies (e.g., high mileage).',
                                'Define scope (Last mile, Long haul).',
                                'Determine routing type (VRP, PDPTW).'
                            ]
                        },
                        {
                            id: 'variables',
                            title: 'Decision Variables',
                            description: 'The "levers" the system can pull—what specifically are we deciding?',
                            color: '#a855f7',
                            twColor: 'purple',
                            details: [
                                'Customer allocation.',
                                'Stop sequencing.',
                                'Route timing.',
                                'Depot selection.'
                            ]
                        },
                        {
                            id: 'objectives',
                            title: 'Objectives & KPIs',
                            description: 'Defining what "optimal" means. Usually a trade-off between competing goals.',
                            color: '#22c55e',
                            twColor: 'green',
                            details: [
                                'Minimize Total Cost.',
                                'Maximize Service Level.',
                                'Minimize Fleet Usage.',
                                'Balance Workload.'
                            ]
                        },
                        {
                            id: 'constraints',
                            title: 'Constraints',
                            description: 'The hard rules the solution must satisfy to be feasible in the real world.',
                            color: '#06b6d4',
                            twColor: 'cyan',
                            details: [
                                'Vehicle Capacity.',
                                'Time Windows.',
                                'Driver Hours.',
                                'Road Restrictions.'
                            ]
                        },
                        {
                            id: 'parameters',
                            title: 'Data & Parameters',
                            description: 'The fuel for the engine. High quality data is non negotiable.',
                            color: '#ffffff',
                            twColor: 'gray',
                            details: [
                                'Geocoded Locations.',
                                'Distance Matrix.',
                                'Vehicle Profiles.',
                                'Service Times.'
                            ]
                        }
                    ]} />
                </div>
            </section>

            {/* Impact - Modified to be distinct */}
            <section className="bg-[#0a0a0a] py-32 border-y border-white/5">
                <div className="container mx-auto px-6 md:px-16">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4 block">Measurable Value</span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Impact Across Sectors</h2>
                        <p className="text-lg text-gray-400">
                            Mathematical optimization isn't just theory—it unlocks specific value drivers across different industries.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Retail & Last Mile */}
                        <div className="p-10 rounded-[2rem] bg-[#111] border border-white/5 hover:border-blue-500/30 transition-all group">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8 text-blue-500 group-hover:scale-110 transition-transform">
                                <Truck size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Last Mile & Retail</h3>
                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                High-density B2C delivery where drop-density and time-window precision drive margins.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <TrendingUp size={16} className="text-green-500" />
                                    <span>Increase stops per route by 15-20%</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <Clock size={16} className="text-green-500" />
                                    <span>98%+ Time window adherence</span>
                                </li>
                            </ul>
                        </div>

                        {/* Service & Technicians */}
                        <div className="p-10 rounded-[2rem] bg-[#111] border border-white/5 hover:border-amber-500/30 transition-all group">
                            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-8 text-amber-500 group-hover:scale-110 transition-transform">
                                <Activity size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Field Service</h3>
                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                Maximizing the utilization of skilled technicians while respecting skill-matching and SLA constraints.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <Zap size={16} className="text-green-500" />
                                    <span>Reduce non-billable travel time</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <Check size={16} className="text-green-500" />
                                    <span>Improve first-time fix rates</span>
                                </li>
                            </ul>
                        </div>

                        {/* Distribution & Haulage */}
                        <div className="p-10 rounded-[2rem] bg-[#111] border border-white/5 hover:border-purple-500/30 transition-all group">
                            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-8 text-purple-500 group-hover:scale-110 transition-transform">
                                <Globe size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Distribution Networks</h3>
                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                Strategic placement of inventory and hubs to balance transportation costs vs warehousing.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <DollarSign size={16} className="text-green-500" />
                                    <span>Optimize total landed cost</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-gray-300">
                                    <MapPin size={16} className="text-green-500" />
                                    <span>Optimal facility location selection</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* How I Create Impact */}
            <section className="py-24 bg-[#050505]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-[#0f0f0f] rounded-[2.5rem] p-12 md:p-16 border border-white/5 relative overflow-hidden">
                        {/* Background Glow */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                                    How I Create Impact
                                </h2>
                                <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
                                    I help organizations transition from reactive ordering to calibrated inventory decisions.
                                    The result is a system you can automate and trust.
                                </p>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center px-8 py-4 rounded-full bg-purple-600 text-white font-bold text-lg hover:bg-purple-500 transition-all shadow-lg shadow-purple-900/30 group"
                                >
                                    Start a conversation
                                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-white mb-8">Typical Outcomes</h3>
                                <div className="space-y-6">
                                    {[
                                        "Significant reduction in total inventory value",
                                        "Increase in first-pass fill rates",
                                        "Stabilization of ordering patterns",
                                        "Reduction in expedite calling",
                                        "Data-driven parameter management"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start space-x-3">
                                            <div className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-500" />
                                            <span className="text-lg text-gray-300">{item}</span>
                                        </div>
                                    ))}
                                </div>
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

export default Logistics;
