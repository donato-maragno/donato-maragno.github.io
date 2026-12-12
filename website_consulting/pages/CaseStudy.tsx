import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { cases } from '../data/cases';
import { VideoVisualizer } from '../components/VideoVisualizer';

const CaseStudy = () => {
    const { id } = useParams<{ id: string }>();
    const project = cases.find(c => c.id === id);

    if (!project) {
        return <Navigate to="/" replace />;
    }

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
                    {project.videoSrc ? (
                        <VideoVisualizer src={project.videoSrc} />
                    ) : (
                        <div className="w-full h-full bg-[#111]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-[2]" />
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.span
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="mono text-blue-500 uppercase tracking-[0.5em] text-sm md:text-base font-bold mb-6 block"
                    >
                        {project.subtitle}
                    </motion.span>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-8xl font-bold tracking-tighter mb-6"
                    >
                        {project.title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
                    >
                        {project.desc}
                    </motion.p>
                </div>
            </section>

            {/* Content Section */}
            <section className="container mx-auto px-6 md:px-16 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-2xl text-gray-300 font-light leading-relaxed mb-12">
                        This case study explores the application of advanced optimization techniques to solve complex operational challenges.
                    </p>

                    <Link
                        to="/contact"
                        className="inline-flex items-center space-x-3 bg-blue-600 text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-[0.3em] hover:bg-blue-500 hover:scale-105 transition-all shadow-2xl shadow-blue-900/40"
                    >
                        <span>Discuss Your Challenge</span>
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </section>

            <div className="fixed bottom-8 left-8 z-50">
                <Link to="/" className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                    <ArrowLeft size={16} />
                    <span>Back to Home</span>
                </Link>
            </div>
        </motion.div>
    );
};

export default CaseStudy;
