import React from 'react';

// We need to define the VIsualizer components here or import them if we want to keep them in a separate file.
// For simplicity, let's keep the visualizers in the components folder or just inline them if they are simple,
// but since they use Videos, maybe we should make a reusable VideoVisualizer component.

// Let's create a definition for the data first.

export interface CaseStudy {
    id: string;
    title: string;
    subtitle: string;
    desc: string;
    videoSrc?: string; // We'll use this for the new VideoVisualizer
    visualType?: 'fleet' | 'inventory' | 'production' | 'strategic'; // To decide which visualizer to render if not video
    problem: string;
    solution: string;
    impact: string;
}

export const cases: CaseStudy[] = [
    {
        id: 'logistics',
        title: 'Routing and Network Optimization',
        subtitle: 'Dynamic Logistics Systems',
        desc: 'Decoding high-frequency city flows into synchronized, resilient last-mile delivery paths.',
        videoSrc: '/videos/logistics.mp4',
        problem: 'Dynamic routing environments with hard time-windows and variable demand create chaotic operational cycles.',
        solution: 'Implementing large-scale VRP models with metaheuristic solvers (ALNS) to re-optimize routes every 15 minutes.',
        impact: 'Unlock real-time responsiveness to traffic, cancellations, and urgent orders.'
    },
    {
        id: 'inventory',
        title: 'Inventory Management',
        subtitle: 'Stochastic Supply Chains',
        desc: 'Achieving a global stock network that adapts to the stochastic nature of industrial demand.',
        videoSrc: '/videos/inventory.mp4',
        problem: 'The Bullwhip Effect and demand stochasticity lead to overstocking in low-priority hubs or stock-outs in critical zones.',
        solution: 'Probabilistic demand forecasting integrated with multi-echelon inventory optimization (MEIO) frameworks.',
        impact: 'Minimized capital lock-up and 99%+ product availability across the network.'
    },
    {
        id: 'manufacturing',
        title: 'Production Scheduling',
        subtitle: 'Industrial Robotics & Flow',
        desc: 'Zero-wait production flows for the world\'s most complex high-tech manufacturing chains.',
        videoSrc: '/videos/production strategy.mp4',
        problem: 'Job-shop dependencies and setup-time constraints lead to idle machines and high WIP (Work-in-Progress).',
        solution: 'Constraint Programming (CP) and MILP to schedule shop-floor sequences with sub-second latency.',
        impact: 'Maximum machine utilization and 40% reduction in lead times.'
    },
    {
        id: 'strategic',
        title: 'Strategic Domains',
        subtitle: 'High-Dimensional Risk',
        desc: 'Navigating systemic uncertainty where mathematical resilience is the primary competitive advantage.',
        videoSrc: '/videos/energy.mp4',
        problem: 'High-dimensional resource challenges where standard heuristics fail to find feasible solutions under pressure.',
        solution: 'Custom mathematical modeling ranging from robust optimization to stochastic simulation and game theory.',
        impact: 'Systemic stability and verified long-term risk mitigation for multi-billion dollar portfolios.'
    }
];
