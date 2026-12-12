export interface PublicationItem {
  id: string;
  year: number;
  title: string;
  venue: string;
  description: string;
  url: string;
  featured?: boolean;
  featuredLabel?: string;
}

export const publications: PublicationItem[] = [
  {
    id: "spare-parts-2026",
    year: 2026,
    title:
      "Learning-Augmented Optimization for Strategic Two-Echelon Spare Parts Network Design",
    venue: "arXiv · Preprint",
    description:
      "Uses graph neural network ensembles as fast surrogates inside search to design two-echelon spare parts inventory networks without re-running costly inventory models for every topology.",
    url: "https://arxiv.org/abs/2609.12524",
  },
  {
    id: "thesis-2025",
    year: 2025,
    title: "Optimization with constraint learning",
    venue: "Doctoral dissertation · University of Amsterdam",
    description:
      "Doctoral thesis developing theory, algorithms, and software for learning planning rules from data, with applications in humanitarian logistics, radiotherapy, and explainable AI.",
    url: "https://hdl.handle.net/11245.1/25bcb39d-9954-4849-9479-812411bd4d36",
    featured: true,
    featuredLabel: "Key work",
  },
  {
    id: "opticl-2025",
    year: 2025,
    title: "OptiCL",
    venue: "Open-source software · Python",
    description:
      "Python package for embedding trained machine learning models directly as learned constraints inside mixed-integer optimization models, developed with collaborators.",
    url: "https://github.com/hwiberg/OptiCL",
    featured: true,
    featuredLabel: "Key work",
  },
  {
    id: "mio-cl-2025",
    year: 2025,
    title: "Mixed-Integer Optimization with Constraint Learning",
    venue: "Operations Research",
    description:
      "Establishes an end-to-end methodology for embedding decision trees, ensembles, and neural networks inside mixed-integer optimization with trust regions to guard against extrapolation.",
    url: "https://doi.org/10.1287/opre.2021.0707",
  },
  {
    id: "aaai-llm-or-2025",
    year: 2025,
    title:
      "Enhancing Decision Making Through the Integration of Large Language Models and Operations Research Optimization",
    venue: "AAAI Conference on Artificial Intelligence",
    description:
      "Explores how large language models and operations research solvers can work together to translate real-world planning problems into mathematical models and explain decisions.",
    url: "https://doi.org/10.1609/aaai.v39i27.35090",
  },
  {
    id: "counterfactual-regions-2024",
    year: 2024,
    title: "Finding Regions of Counterfactual Explanations via Robust Optimization",
    venue: "INFORMS Journal on Computing",
    description:
      "Applies robust optimization to compute entire hyperbox regions of valid counterfactual explanations rather than isolated points, offering resilient recourse options.",
    url: "https://doi.org/10.1287/ijoc.2023.0153",
  },
  {
    id: "ocl-survey-2024",
    year: 2024,
    title: "Optimization with constraint learning: A framework and survey",
    venue: "European Journal of Operational Research",
    description:
      "Presents a unified five-stage framework and literature survey connecting predictive machine learning models with prescriptive mathematical optimization.",
    url: "https://doi.org/10.1016/j.ejor.2023.04.041",
  },
  {
    id: "radiotherapy-2024",
    year: 2024,
    title:
      "Embedding machine learning based toxicity models within radiotherapy treatment plan optimization",
    venue: "Physics in Medicine & Biology",
    description:
      "Integrates patient-specific ML toxicity predictors directly into radiotherapy treatment optimization to personalize dosing while limiting adverse side effects.",
    url: "https://doi.org/10.1088/1361-6560/ad2d7e",
  },
  {
    id: "output-trees-2024",
    year: 2024,
    title: "Output-Constrained Decision Trees",
    venue: "arXiv · Preprint",
    description:
      "Introduces methods for training regression decision trees whose predictions satisfy domain-specific operational or structural constraints by construction.",
    url: "https://arxiv.org/abs/2405.15314",
  },
  {
    id: "copilot-2024",
    year: 2024,
    title:
      "From Large Language Models and Optimization to Decision Optimization CoPilot: A Research Manifesto",
    venue: "arXiv · Preprint",
    description:
      "Outlines a research roadmap for conversational AI copilots that assist domain experts from problem formulation through sensitivity analysis.",
    url: "https://arxiv.org/abs/2402.16269",
  },
  {
    id: "last-mile-2023",
    year: 2023,
    title:
      "Learn global and optimize local: A data-driven methodology for last-mile routing",
    venue: "Computers & Operations Research",
    description:
      "Learns high-level zone sequencing from historical driver routes and optimizes stop order locally so delivery plans align with real-world driver preferences.",
    url: "https://doi.org/10.1016/j.cor.2023.106312",
  },
  {
    id: "ce-ocl-2022",
    year: 2022,
    title:
      "Counterfactual Explanations Using Optimization With Constraint Learning",
    venue: "arXiv · NeurIPS Workshop",
    description:
      "Proposes CE-OCL, combining optimization with constraint learning to generate realistic, actionable, and diverse counterfactual explanations for classifiers.",
    url: "https://arxiv.org/abs/2209.10997",
  },
];
