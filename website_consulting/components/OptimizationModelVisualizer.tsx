import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type Step = {
    id: 'problem' | 'variables' | 'objectives' | 'constraints' | 'parameters';
    title: string;
    description: string;
    color: string;
    twColor: string;
    details: string[];
};

interface OptimizationModelVisualizerProps {
    steps: Step[];
}

export const OptimizationModelVisualizer = ({ steps }: OptimizationModelVisualizerProps) => {
    const [activeStep, setActiveStep] = useState<Step['id']>('problem');
    const [hoveredStep, setHoveredStep] = useState<Step['id'] | null>(null);

    const activeStepData = steps.find(s => s.id === activeStep)!;

    // Helper to determine if a ring is active or hovered
    const getState = (id: Step['id']) => {
        if (hoveredStep === id) return 'hovered';
        if (activeStep === id) return 'active';
        return 'inactive';
    };

    const getStrokeColor = (stepId: Step['id'], state: string) => {
        if (state === 'inactive') return '#374151'; // Gray-700 (was Gray-800)
        const step = steps.find(s => s.id === stepId)!;
        return step.color;
    };

    const getOpacity = (state: string) => {
        if (state === 'inactive') return 0.5; // Was 0.2
        return 1;
    };

    // Mapping steps to rings (Outer to Inner)
    // 0: Problem (Outer)
    // 1: Variables
    // 2: Objectives
    // 3: Constraints
    // 4: Parameters (Core)

    return (
        <div className="w-full max-w-7xl mx-auto py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Abstract Gyroscope / Reactor Core */}
                <div className="relative w-full aspect-square max-w-[400px] flex items-center justify-center mx-auto lg:mx-0">

                    {/* Background Glow (Dynamic based on active step) */}
                    <motion.div
                        animate={{ backgroundColor: activeStepData.color }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 blur-[120px] rounded-full opacity-10"
                    />

                    <svg viewBox="0 0 500 500" className="w-full h-full overflow-visible relative z-10">
                        <defs>
                            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* RING 1: PROBLEM (OUTER) */}
                        <motion.g
                            animate={{ rotate: 360 }}
                            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                            style={{ originX: "250px", originY: "250px" }}
                        >
                            <Ring
                                radius={200}
                                stroke={getStrokeColor('problem', getState('problem'))}
                                opacity={getOpacity(getState('problem'))}
                                onHover={() => setHoveredStep('problem')}
                                onLeave={() => setHoveredStep(null)}
                                onClick={() => setActiveStep('problem')}
                            />
                        </motion.g>

                        {/* RING 2: VARIABLES (TILTED 1) */}
                        <motion.g
                            animate={{ rotate: -360 }}
                            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                            style={{ originX: "250px", originY: "250px" }}
                        >
                            {/* Create an ellipse look by scaling Y? Standard SVG ellipse?
                                 Interactive SVG parts can be tricky with transforms.
                                 Let's use simple circles but grouped with rotation to create complexity.
                             */}
                            <Ring
                                radius={160}
                                stroke={getStrokeColor('variables', getState('variables'))}
                                opacity={getOpacity(getState('variables'))}
                                onHover={() => setHoveredStep('variables')}
                                onLeave={() => setHoveredStep(null)}
                                onClick={() => setActiveStep('variables')}
                                dashArray="10, 10"
                            />
                        </motion.g>

                        {/* RING 3: OBJECTIVES (TILTED 2) */}
                        <motion.g
                            animate={{ rotate: 180 }}
                            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                            style={{ originX: "250px", originY: "250px" }}
                        >
                            <Ring
                                radius={120}
                                stroke={getStrokeColor('objectives', getState('objectives'))}
                                opacity={getOpacity(getState('objectives'))}
                                onHover={() => setHoveredStep('objectives')}
                                onLeave={() => setHoveredStep(null)}
                                onClick={() => setActiveStep('objectives')}
                                width={4}
                            />
                        </motion.g>

                        {/* RING 4: CONSTRAINTS */}
                        <motion.g
                            animate={{ rotate: -180 }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            style={{ originX: "250px", originY: "250px" }}
                        >
                            <Ring
                                radius={80}
                                stroke={getStrokeColor('constraints', getState('constraints'))}
                                opacity={getOpacity(getState('constraints'))}
                                onHover={() => setHoveredStep('constraints')}
                                onLeave={() => setHoveredStep(null)}
                                onClick={() => setActiveStep('constraints')}
                                dashArray="4, 4"
                            />
                        </motion.g>

                        {/* CORE: PARAMETERS */}
                        <motion.g
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            onClick={() => setActiveStep('parameters')}
                            onMouseEnter={() => setHoveredStep('parameters')}
                            onMouseLeave={() => setHoveredStep(null)}
                            className="cursor-pointer"
                        >
                            <circle cx="250" cy="250" r="30" fill={getStrokeColor('parameters', getState('parameters'))} opacity={0.8} />
                            <circle cx="250" cy="250" r="40" stroke={getStrokeColor('parameters', getState('parameters'))} strokeWidth="1" opacity={0.4} fill="none" />
                        </motion.g>
                    </svg>

                    {/* Navigation Labels (HUD Style) */}
                    <div className="absolute inset-0 pointer-events-none z-20">
                        {/* Define positions for labels based on ring radius approx */}
                        {/* Problem: Top Centered */}
                        <Label
                            stepId="problem"
                            label="1. Problem"
                            color={steps.find(s => s.id === 'problem')!.color}
                            x="50%" y="5%"
                            isActive={activeStep === 'problem'}
                            isHovered={hoveredStep === 'problem'}
                            onClick={() => setActiveStep('problem')}
                            onHover={() => setHoveredStep('problem')}
                            onLeave={() => setHoveredStep(null)}
                        />
                        {/* Variables: Top Right */}
                        <Label
                            stepId="variables"
                            label="2. Variables"
                            color={steps.find(s => s.id === 'variables')!.color}
                            x="85%" y="25%"
                            isActive={activeStep === 'variables'}
                            isHovered={hoveredStep === 'variables'}
                            onClick={() => setActiveStep('variables')}
                            onHover={() => setHoveredStep('variables')}
                            onLeave={() => setHoveredStep(null)}
                        />
                        {/* Objectives: Bottom Right */}
                        <Label
                            stepId="objectives"
                            label="3. Objectives"
                            color={steps.find(s => s.id === 'objectives')!.color}
                            x="85%" y="75%"
                            isActive={activeStep === 'objectives'}
                            isHovered={hoveredStep === 'objectives'}
                            onClick={() => setActiveStep('objectives')}
                            onHover={() => setHoveredStep('objectives')}
                            onLeave={() => setHoveredStep(null)}
                        />
                        {/* Constraints: Bottom Left */}
                        <Label
                            stepId="constraints"
                            label="4. Constraints"
                            color={steps.find(s => s.id === 'constraints')!.color}
                            x="15%" y="75%"
                            isActive={activeStep === 'constraints'}
                            isHovered={hoveredStep === 'constraints'}
                            onClick={() => setActiveStep('constraints')}
                            onHover={() => setHoveredStep('constraints')}
                            onLeave={() => setHoveredStep(null)}
                        />
                        {/* Parameters: Top Left */}
                        <Label
                            stepId="parameters"
                            label="5. Parameters"
                            color={steps.find(s => s.id === 'parameters')!.color}
                            x="15%" y="25%"
                            isActive={activeStep === 'parameters'}
                            isHovered={hoveredStep === 'parameters'}
                            onClick={() => setActiveStep('parameters')}
                            onHover={() => setHoveredStep('parameters')}
                            onLeave={() => setHoveredStep(null)}
                        />
                    </div>
                </div>

                {/* Content Panel */}
                <div className="flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStep}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="bg-[#0a0a0a] border border-white/10 p-10 rounded-[2rem] relative overflow-hidden"
                            style={{ borderColor: `${activeStepData.color}30` }} // 30 = approx 20% opacity
                        >
                            {/* Decorative highlight */}
                            <motion.div
                                className="absolute top-0 left-0 w-2 h-full"
                                animate={{ backgroundColor: activeStepData.color }}
                            />

                            <span
                                className="mono text-[10px] uppercase tracking-[0.4em] mb-4 block"
                                style={{ color: activeStepData.color }}
                            >
                                Layer {steps.findIndex(s => s.id === activeStep) + 1} / 5
                            </span>

                            <h3 className="text-4xl lg:text-5xl font-bold text-white tracking-tighter mb-6">
                                {activeStepData.title}
                            </h3>

                            <p className="text-lg text-gray-400 mb-10 leading-relaxed font-light">
                                {activeStepData.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeStepData.details.map((detail, idx) => (
                                    <div
                                        key={idx}
                                        className="p-4 rounded-xl bg-white/5 border border-white/5 text-sm text-gray-300"
                                    >
                                        {detail}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

// Sub-component for a ring to handle hover states cleanly
const Ring = ({
    radius,
    stroke,
    opacity,
    width = 2,
    dashArray,
    onHover,
    onLeave,
    onClick
}: {
    radius: number,
    stroke: string,
    opacity: number,
    width?: number,
    dashArray?: string,
    onHover: () => void,
    onLeave: () => void,
    onClick: () => void
}) => {
    return (
        <g
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            onClick={onClick}
            className="cursor-pointer transition-all duration-300"
        >
            {/* Transparent Hit Area (Thicker) */}
            <circle cx="250" cy="250" r={radius} stroke="transparent" strokeWidth="40" fill="none" />

            {/* Visible Ring */}
            <motion.circle
                cx="250"
                cy="250"
                r={radius}
                stroke={stroke}
                strokeWidth={width}
                fill="none"
                strokeDasharray={dashArray}
                initial={false}
                animate={{ stroke, opacity }}
                transition={{ duration: 0.3 }}
                // Add a subtle glow filter if active
                filter={opacity === 1 ? 'url(#glow)' : undefined}
            />
        </g>
    );
};

const Label = ({
    stepId,
    label,
    color,
    x,
    y,
    isActive,
    isHovered,
    onClick,
    onHover,
    onLeave
}: {
    stepId: string,
    label: string,
    color: string,
    x: string,
    y: string,
    isActive: boolean,
    isHovered: boolean,
    onClick: () => void,
    onHover: () => void,
    onLeave: () => void
}) => {
    return (
        <div
            className="absolute pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: x, top: y }}
            onClick={onClick}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
        >
            <motion.div
                animate={{
                    scale: isActive || isHovered ? 1.1 : 1,
                    opacity: isActive || isHovered ? 1 : 0.5,
                    backgroundColor: isActive ? color : isHovered ? `${color}20` : 'rgba(0,0,0,0.4)',
                    borderColor: isActive ? color : 'rgba(255,255,255,0.1)'
                }}
                className={`
                    px-4 py-2 rounded-full border backdrop-blur-md transition-colors duration-300
                    ${isActive ? 'text-white shadow-lg' : 'text-gray-400'}
                `}
                style={{
                    boxShadow: isActive ? `0 0 20px ${color}50` : 'none',
                    color: isActive ? (color === '#ffffff' ? '#000' : '#fff') : isHovered ? '#fff' : '#9ca3af'
                }}
            >
                <span className="text-xs font-bold uppercase tracking-widest whitespace-nowrap">{label}</span>
            </motion.div>
        </div>
    )
}
