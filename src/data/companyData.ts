export interface CompanyContact {
  email: string;
  phones: string[];
  ecosystemRegion: string;
  youtube: string;
  website: string;
}

export interface StrategicObjective {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface TechnologyCapability {
  id: string;
  title: string;
  shortDesc: string;
  href: string;
  icon: string;
  accent: 'cyan' | 'blue' | 'violet';
  tags: string[];
}

export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  businessProblem: string;
  capabilities: string[];
  technologies: string[];
  applications: string[];
  visualMode: 'quantum-gpt' | 'agents' | 'compiler' | 'enablement';
  featured?: boolean;
}

export type ProjectCategory =
  | 'Quantum Computing'
  | 'AI'
  | 'Medical'
  | 'Logistics'
  | 'Telecom'
  | 'Cryptography'
  | 'Optimization'
  | 'Other Technology Projects';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  problemStatement: string;
  approach: string;
  technologies: string[];
  implementation: string[];
  verifiedScopeNote: string;
  visualType: 'processor' | 'neural' | 'molecular' | 'routing' | 'telecom' | 'crypto' | 'campus';
  featured?: boolean;
}

export interface IndustrySolution {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  capabilities: { title: string; description: string }[];
  algorithmsAndTech: string[];
  useCases: string[];
  visualType: 'molecular' | 'routing' | 'telecom' | 'processor' | 'crypto' | 'neural';
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  expertise: string[];
  biography: string;
  initials: string;
  linkedin?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category:
    | 'Quantum Computing'
    | 'Artificial Intelligence'
    | 'Agentic AI'
    | 'Quantum Research'
    | 'Quantum Optimization'
    | 'Cybersecurity'
    | 'Industry Technology';
  date: string;
  source: string;
  isCompanyInsight: boolean;
  summary: string;
  keyPoints: string[];
}

export interface AlgorithmCategory {
  category: string;
  algorithms: string[];
  description: string;
}

export const COMPANY_INFO = {
  name: 'TechworldQuantumAI',
  brandMessage: 'Engineering Tomorrow Through Quantum Intelligence.',
  heroHeadline: 'Engineering the Next Era of Quantum Computing & Artificial Intelligence',
  heroSubheading:
    'Transforming complex challenges into intelligent solutions through Quantum Computing, Advanced AI, Hardware Simulation, and Next-Generation Engineering.',
  visionStatement:
    'Pioneering the convergence of next-generation quantum hardware simulation, advanced post-quantum cryptography, and intelligent multi-domain AI agents to drive transformative computing outcomes across software, telecommunications, finance, logistics, drug discovery, energy, avionics, and agriculture.',
  missionPoints: [
    'Engineer applied Quantum Computing and Artificial Intelligence R&D solutions using physical principles, mathematical algorithms, and autonomous agent architectures.',
    'Advance chip-level quantum hardware simulation, post-quantum security, and domain-adapted generative AI systems such as QuantumGPT.',
    'Collaborate with enterprises, research institutions, and industrial specialists to accelerate real-world adoption and quantum-AI engineering talent readiness.',
  ],
  contact: {
    email: 'Contact@techworldquantumai.com',
    phones: ['+91-6302367234', '+91-92472 44016'],
    ecosystemRegion: 'Amaravati, Andhra Pradesh, India (Quantum Ecosystem Region)',
    youtube: 'https://www.youtube.com/@TechworldQuantumAI-n9s',
    website: 'https://www.techworldquantumai.com/',
  } satisfies CompanyContact,
};

export const STRATEGIC_OBJECTIVES: StrategicObjective[] = [
  {
    number: '01',
    title: 'Hardware Simulation',
    subtitle: 'Electromagnetic & HFSS Modeling',
    description:
      'Simulation of quantum hardware using advanced Electromagnetic and High-Frequency Structure Simulators (HFSS) to model superconducting cavity behavior and chip-level fidelity.',
    highlights: [
      'HFSS electromagnetic resonator and coupling modeling',
      'Superconducting qubit architecture & noise characterization',
      'Cryogenic control interface & signal integrity research',
    ],
  },
  {
    number: '02',
    title: 'Applied Quantum R&D',
    subtitle: 'Industry Solutions & Optimization',
    description:
      'Dedicated research and engineering across drug discovery, quantitative financial modeling, Post-Quantum Cryptography, 5G/4G communication systems, cellular tower optimization, logistics, avionics, and energy networks.',
    highlights: [
      'VQE molecular modeling & high-accuracy RNA analysis',
      '5G/4G tower optimization & quantum-secured communications',
      'Combinatorial logistics & quantitative portfolio modeling',
    ],
  },
  {
    number: '03',
    title: 'Quantum AI & Autonomous Agents',
    subtitle: 'Multi-Domain Agentic Systems for QAOA & QUBO',
    description:
      'Developing autonomous AI agents trained to enhance quantum algorithms—including QAOA and QUBO combinatorial solvers—alongside enterprise multi-agent deployments.',
    highlights: [
      'Autonomous agents accelerating QAOA & QUBO workflows',
      'Cross-industry deployment across Telecom, Avionics, Defense, Healthcare & E-Commerce',
      'Enterprise automation for software testing, HR operations, hospitality & real estate',
    ],
  },
  {
    number: '04',
    title: 'Generative Quantum Products',
    subtitle: 'QuantumGPT & Domain-Adapted RAG',
    description:
      'Building specialized generative AI products such as QuantumGPT leveraging Retrieval-Augmented Generation (RAG) for deep technical domains, physical simulations, and quantum circuit workflows.',
    highlights: [
      'Domain-adapted RAG architecture for quantum & physics literature',
      'Quantum circuit syntax and linear algebra workflow assistance',
      'Enterprise-grade retrieval pipelines for technical R&D teams',
    ],
  },
];

export const TECHNOLOGY_CAPABILITIES: TechnologyCapability[] = [
  {
    id: 'quantum-computing',
    title: 'Quantum Computing',
    shortDesc:
      'Hybrid quantum-classical architectures, superconducting processor engineering, and applied quantum research across enterprise verticals.',
    href: '/technologies/quantum-computing',
    icon: 'Cpu',
    accent: 'cyan',
    tags: ['Superconducting Qubits', 'Hybrid QPU', 'Qiskit Workflows'],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    shortDesc:
      'Domain-adapted AI engineering uniting machine learning, intelligent automation, and quantum-enhanced neural architectures.',
    href: '/technologies/artificial-intelligence',
    icon: 'BrainCircuit',
    accent: 'violet',
    tags: ['Enterprise AI', 'Quantum ML', 'Intelligent Automation'],
  },
  {
    id: 'hardware-simulation',
    title: 'Quantum Hardware Simulation',
    shortDesc:
      'High-Frequency Structure Simulation (HFSS) and electromagnetic modeling to evaluate resonator fidelity and superconducting chip geometry.',
    href: '/technologies/hardware-simulation',
    icon: 'Radio',
    accent: 'blue',
    tags: ['HFSS Simulation', 'EM Cavity Modeling', 'Chip Fidelity'],
  },
  {
    id: 'advanced-optimization',
    title: 'Advanced Optimization',
    shortDesc:
      'Mathematical modeling with QAOA, QUBO, VQE, Grover, and Max-Cut to tackle NP-hard routing, tower placement, and portfolio allocation.',
    href: '/technologies/quantum-algorithms',
    icon: 'Network',
    accent: 'cyan',
    tags: ['QAOA', 'QUBO', 'VQE & Max-Cut'],
  },
  {
    id: 'post-quantum-cryptography',
    title: 'Post-Quantum Cryptography',
    shortDesc:
      'Quantum-resistant cryptographic research, QKD protocols (BB84, B92, E91), and AI-augmented defense for satellite and telecom channels.',
    href: '/technologies/post-quantum-cryptography',
    icon: 'ShieldCheck',
    accent: 'blue',
    tags: ['PQC', 'BB84 / E91', 'Quantum Comms'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI & RAG',
    shortDesc:
      'Proprietary Retrieval-Augmented Generation systems including QuantumGPT engineered for physics simulation datasets and technical synthesis.',
    href: '/products/quantumgpt',
    icon: 'Sparkles',
    accent: 'violet',
    tags: ['QuantumGPT', 'Technical RAG', 'Domain Transformers'],
  },
  {
    id: 'autonomous-ai-agents',
    title: 'Autonomous AI Agents',
    shortDesc:
      'Multi-agent orchestration frameworks automating complex decisions in telecom mesh networks, avionics validation, healthcare, and enterprise ops.',
    href: '/technologies/artificial-intelligence',
    icon: 'Bot',
    accent: 'cyan',
    tags: ['Agentic AI', 'Multi-Agent Systems', 'n8n & Workflow Auto'],
  },
  {
    id: 'enterprise-solutions',
    title: 'Enterprise Technology Solutions',
    shortDesc:
      'End-to-end R&D, software architecture, automated testing, HR operations automation, and technical capability transfer for organizations.',
    href: '/solutions',
    icon: 'Layers',
    accent: 'blue',
    tags: ['Custom R&D', 'Automation Pipelines', 'System Integration'],
  },
];

export const QUANTUM_ALGORITHMS_MATRIX: AlgorithmCategory[] = [
  {
    category: 'Foundational',
    algorithms: ["Shor's Algorithm", "Grover's Algorithm", 'Deutsch-Jozsa', 'Bernstein-Vazirani', "Simon's Algorithm"],
    description: 'Core quantum speedup primitives for integer factorization, unstructured search, and oracle separation.',
  },
  {
    category: 'Simulation & Chemistry',
    algorithms: ['VQE (Variational Quantum Eigensolver)', 'QAOA', 'QPE (Quantum Phase Estimation)', 'QFT', 'Hamiltonian Simulation'],
    description: 'Hybrid and fault-tolerant approaches for molecular ground-state energies and combinatorial Hamiltonians.',
  },
  {
    category: 'Quantum Machine Learning',
    algorithms: ['QSVM', 'QNN (Quantum Neural Networks)', 'HHL Algorithm', 'Quantum k-Means', 'QCNN (FRQI / NEQR)'],
    description: 'Parameterized quantum circuits and kernel methods applied to high-dimensional classification and regression.',
  },
  {
    category: 'Cryptography & Communication',
    algorithms: ['BB84 Protocol', 'B92 Protocol', 'E91 Entanglement Protocol', 'Quantum Teleportation', 'Superdense Coding'],
    description: 'Information-theoretic key distribution and secure state transmission across optical and satellite links.',
  },
  {
    category: 'Optimization & Search',
    algorithms: ['QUBO Formulation', 'Max-Cut QAOA', 'Amplitude Estimation', 'Quantum Walks', 'Quantum Counting', 'Hidden Shift'],
    description: 'Structured exploration of vast discrete search spaces for logistics, telecom towers, and financial portfolios.',
  },
  {
    category: 'Error Correction',
    algorithms: ['Shor 9-Qubit Code', 'Steane Code', 'Surface Code', 'Dynamic Error Mitigation'],
    description: 'Fault-tolerant encoding and noise-suppression techniques essential for reliable physical quantum execution.',
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare & Medical',
    headline: 'Quantum Drug Discovery, Molecular Simulation & RNA Research',
    summary:
      'Accelerating molecular energy estimation, chemical compound screening, and high-accuracy RNA modeling through VQE, Grover search, and autonomous AI healthcare agents.',
    challenge:
      'Classical simulation of strongly correlated electron systems and large molecular interactions scales exponentially, creating major bottlenecks in drug candidate discovery and RNA modeling.',
    approach:
      'TechworldQuantumAI applies Variational Quantum Eigensolver (VQE) workflows for molecular energy approximation, Grover search concepts for large chemical compound databases, and AI-assisted research automation.',
    capabilities: [
      {
        title: 'VQE Molecular Energy Simulation',
        description:
          'Hybrid quantum-classical variational circuits designed to estimate molecular ground-state energies for candidate compounds.',
      },
      {
        title: 'Grover-Assisted Compound Screening',
        description:
          'Quantum search formulations targeting accelerated candidate identification across large unstructured molecular libraries.',
      },
      {
        title: 'High-Accuracy RNA Modeling',
        description:
          'Applying quantum-inspired optimization and physical modeling toward improved structural accuracy in RNA research.',
      },
      {
        title: 'AI Healthcare Research Agents',
        description:
          'Domain-adapted RAG and multi-agent pipelines supporting biomedical literature synthesis and clinical data workflows.',
      },
    ],
    algorithmsAndTech: ['VQE', "Grover's Search", 'Hamiltonian Simulation', 'QUBO Folding Models', 'Agentic AI', 'RAG'],
    useCases: [
      'Molecular ground-state energy estimation',
      'Chemical database candidate prioritization',
      'RNA structural modeling research',
      'Healthcare operational & research AI agents',
    ],
    visualType: 'molecular',
  },
  {
    slug: 'logistics',
    name: 'Logistics & Supply Chain',
    headline: 'Combinatorial Route, Fleet & Delivery Network Optimization',
    summary:
      'Formulating complex routing, scheduling, and network load-balancing challenges as QUBO and Max-Cut models solved with QAOA and AI-guided optimization agents.',
    challenge:
      'Dynamic multi-depot routing, fleet scheduling, and congested hub networks grow factorially with nodes and constraints, straining conventional classical heuristics.',
    approach:
      'We transform real-world supply chain topologies into Quadratic Unconstrained Binary Optimization (QUBO) representations and apply Quantum Approximate Optimization Algorithm (QAOA) and Max-Cut partitioning enhanced by autonomous AI agents.',
    capabilities: [
      {
        title: 'QAOA Route Optimization',
        description:
          'Parameterized quantum circuits exploring high-dimensional routing landscapes to identify lower-cost delivery paths.',
      },
      {
        title: 'QUBO Mathematical Formulation',
        description:
          'Encoding vehicle capacity, delivery windows, and hub constraints into Ising / QUBO Hamiltonians.',
      },
      {
        title: 'Max-Cut Network Segmentation',
        description:
          'Graph partitioning strategies that isolate supply-chain bottlenecks and balance freight load across distribution regions.',
      },
      {
        title: 'AI-Enhanced Solver Orchestration',
        description:
          'Autonomous AI agents tuning variational parameters and bridging enterprise ERP/TMS data with quantum optimization pipelines.',
      },
    ],
    algorithmsAndTech: ['QAOA', 'QUBO', 'Max-Cut Graph Partitioning', 'Hybrid Classical-Quantum Solvers', 'Autonomous AI Agents'],
    useCases: [
      'Last-mile & multi-hub route optimization',
      'Fleet dispatch & resource allocation',
      'Network bottleneck segmentation via Max-Cut',
      'Supply chain demand and scheduling modeling',
    ],
    visualType: 'routing',
  },
  {
    slug: 'telecommunications',
    name: 'Telecommunications',
    headline: '5G/4G Network Optimization, Tower Placement & Autonomous Mesh AI',
    summary:
      'Combining quantum combinatorial optimization with self-governing multi-agent AI to optimize 5G/4G cellular towers, spectrum allocation, and quantum-secured communication links.',
    challenge:
      'Dense 5G and 4G cellular networks face continuous interference, coverage-capacity trade-offs, dynamic traffic spikes, and growing security threats across backhaul and satellite links.',
    approach:
      'TechworldQuantumAI develops QUBO/QAOA formulations for cellular tower placement and resource allocation alongside multi-agent AI architectures for autonomous spectrum allocation, dynamic rerouting, and self-healing mesh resilience.',
    capabilities: [
      {
        title: '5G/4G Cellular Tower Optimization',
        description:
          'Combinatorial optimization modeling for tower configuration, coverage maximization, and interference minimization.',
      },
      {
        title: 'Autonomous Spectrum Allocation',
        description:
          'Multi-agent AI systems dynamically adjusting bandwidth and traffic routing in response to real-time network telemetry.',
      },
      {
        title: 'Self-Healing Mesh Topologies',
        description:
          'Agentic coordination protocols engineered to detect node degradation and preserve network continuity.',
      },
      {
        title: 'Quantum-Secured Satellite & Optical Links',
        description:
          'Integrating post-quantum cryptography and QKD concepts with AI-driven signal sensing for clearer, protected transmission.',
      },
    ],
    algorithmsAndTech: ['QAOA / QUBO', 'Multi-Agent AI', '5G/4G RF Optimization', 'Quantum Communication (BB84/E91)', 'AI Signal Sensing'],
    useCases: [
      '5G/4G cellular tower & frequency optimization',
      'Dynamic traffic rerouting & congestion control',
      'Quantum-secured satellite telecom links',
      'Telecom sensing accuracy improvement via AI',
    ],
    visualType: 'telecom',
  },
  {
    slug: 'finance',
    name: 'Financial Services',
    headline: 'Quantitative Finance, Portfolio Modeling & Risk Optimization',
    summary:
      'Applying quantum optimization algorithms, amplitude estimation concepts, and intelligent AI analytics to complex portfolio construction and quantitative financial modeling.',
    challenge:
      'Multi-asset portfolio optimization under discrete constraints, correlated risk factors, and non-linear market dynamics demands intensive computational exploration.',
    approach:
      'Our R&D translates portfolio allocation and risk-return trade-offs into structured quantum optimization pipelines—spanning algorithm design, simulation testing, and iterative performance analysis.',
    capabilities: [
      {
        title: 'Quantum Portfolio Modeling',
        description:
          'Formulating mean-variance and constrained asset allocation problems into QUBO and QAOA optimization frameworks.',
      },
      {
        title: 'Simulation & Scenario Validation',
        description:
          'Rigorous hybrid simulation workflows validating quantum optimization behavior against classical baselines.',
      },
      {
        title: 'Amplitude Estimation Research',
        description:
          'Exploring quantum amplitude estimation concepts for faster statistical sampling and risk metric evaluation.',
      },
      {
        title: 'Agentic Financial Operations',
        description:
          'Autonomous AI workflows supporting document intelligence, compliance synthesis, and analytical pipelines.',
      },
    ],
    algorithmsAndTech: ['QUBO Portfolio Formulation', 'QAOA', 'Quantum Amplitude Estimation', 'Quantum Machine Learning', 'Financial AI Agents'],
    useCases: [
      'Constrained asset allocation modeling',
      'Risk correlation & scenario simulation',
      'Automated financial research synthesis',
      'Enterprise fintech process automation',
    ],
    visualType: 'processor',
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    headline: 'Post-Quantum Cryptography & Quantum-Safe Communication Systems',
    summary:
      'Preparing critical infrastructure, enterprise networks, and telecom channels for the post-quantum era through quantum-resistant cryptography, QKD research, and AI threat detection.',
    challenge:
      'Advances in quantum factoring algorithms (such as Shor’s algorithm) threaten widely deployed classical public-key cryptography, creating "harvest now, decrypt later" risk for sensitive enterprise and government data.',
    approach:
      'TechworldQuantumAI researches and engineers Post-Quantum Cryptography (PQC) migration architectures, quantum key distribution protocols (BB84, B92, E91), and AI-driven anomaly detection to establish layered cyber resilience.',
    capabilities: [
      {
        title: 'Post-Quantum Cryptography Architecture',
        description:
          'Evaluating and integrating quantum-resistant cryptographic primitives to safeguard long-lived sensitive data.',
      },
      {
        title: 'Quantum Key Distribution (QKD) Protocols',
        description:
          'Simulation and protocol engineering across BB84, B92, E91, and quantum teleportation communication models.',
      },
      {
        title: 'Quantum-Secured Telecom & Satellite Channels',
        description:
          'Combining cryptographic hardening with signal-level resilience for high-security enterprise and telecom infrastructure.',
      },
      {
        title: 'AI-Driven Threat Detection',
        description:
          'Pairing quantum-safe encryption layers with autonomous AI anomaly monitoring across distributed networks.',
      },
    ],
    algorithmsAndTech: ['Post-Quantum Cryptography', 'BB84 / B92 / E91', 'Quantum Teleportation', "Shor's Threat Modeling", 'AI Intrusion Analytics'],
    useCases: [
      'Cryptographic readiness & PQC architecture',
      'Quantum-secured enterprise communication research',
      'Satellite & telecom channel hardening',
      'Hybrid Quantum-AI cybersecurity defense',
    ],
    visualType: 'crypto',
  },
  {
    slug: 'avionics-defense',
    name: 'Avionics & Defense Communication',
    headline: 'Deterministic Agentic AI, Avionics Validation & Resilient Communications',
    summary:
      'Engineering deterministic multi-agent AI frameworks, automated telemetry fault isolation, quantum-enhanced sensing, and secure communication optimization for mission-critical aerospace and defense domains.',
    challenge:
      'Mission-critical avionics and defense communications require ultra-reliable telemetry diagnostics, deterministic validation, secure links, and rapid decision support under stringent constraints.',
    approach:
      'We design deterministic multi-agent validation architectures for flight telemetry monitoring alongside quantum-safe communication optimization and AI-enhanced sensor intelligence.',
    capabilities: [
      {
        title: 'Deterministic Flight System Monitoring',
        description:
          'Structured agentic AI workflows designed for repeatable telemetry inspection and operational state verification.',
      },
      {
        title: 'Automated Telemetry Fault Isolation',
        description:
          'Rapid anomaly correlation across multi-sensor data streams to support engineering diagnostics and validation.',
      },
      {
        title: 'Adaptive Flight Control Validation Agents',
        description:
          'Automated testing and simulation validation agents supporting rigorous engineering verification cycles.',
      },
      {
        title: 'Secure Defense Communication Optimization',
        description:
          'Post-quantum cryptographic research and resilient signal routing architectures for high-assurance links.',
      },
    ],
    algorithmsAndTech: ['Deterministic Agentic AI', 'Telemetry Fault Isolation', 'Post-Quantum Cryptography', 'AI Sensor Fusion', 'Automated Validation'],
    useCases: [
      'Avionics telemetry diagnostics & fault isolation',
      'Adaptive flight control validation pipelines',
      'Resilient defense communication optimization',
      'AI-enhanced satellite & remote sensing',
    ],
    visualType: 'neural',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'quantumgpt',
    name: 'QuantumGPT',
    category: 'Flagship Generative Quantum-AI Platform',
    tagline: 'Domain-adapted generative transformer and RAG engine engineered for quantum computing, physics simulations, and technical R&D.',
    overview:
      'QuantumGPT is TechworldQuantumAI’s flagship proprietary Retrieval-Augmented Generation (RAG) and domain-adapted generative AI platform. Purpose-built for deep technical teams, it bridges physical simulation datasets, quantum circuit syntax, and complex linear algebra workflows.',
    businessProblem:
      'General-purpose language models struggle with rigorous quantum circuit formulations, domain-specific physical simulation datasets, Hamiltonian notation, and specialized R&D documentation—producing unreliable outputs for engineering teams.',
    capabilities: [
      'Specialized Retrieval-Augmented Generation (RAG) grounded in verified technical and quantum computing knowledge bases',
      'Support for quantum circuit syntax, gate decompositions, and linear algebra workflows',
      'Contextual synthesis over physical simulation datasets and algorithmic research pipelines',
      'Enterprise deployment readiness for R&D teams across telecom, healthcare, finance, and software engineering',
    ],
    technologies: ['Domain-Adapted Transformers', 'Retrieval-Augmented Generation (RAG)', 'Vector Indexing', 'Quantum Circuit Syntax Parsing', 'Linear Algebra Workflows'],
    applications: [
      'Accelerating quantum algorithm design and documentation',
      'Technical R&D knowledge synthesis for engineering organizations',
      'Assisting QAOA, VQE, and QUBO formulation workflows',
      'Supporting quantum software developers and research analysts',
    ],
    visualMode: 'quantum-gpt',
    featured: true,
  },
  {
    slug: 'quantum-ai-agent-suite',
    name: 'Autonomous Quantum-AI Agent Suite',
    category: 'Multi-Agent Enterprise & Optimization Platform',
    tagline: 'Self-governing AI agents engineered to enhance QAOA/QUBO quantum solvers and automate mission-critical enterprise operations.',
    overview:
      'A modular Agentic AI framework designed to orchestrate specialized autonomous agents across two core frontiers: enhancing quantum combinatorial optimization algorithms (QAOA & QUBO) and automating complex operational workflows across major industries.',
    businessProblem:
      'Both hybrid quantum workflows and enterprise operations require continuous parameter tuning, cross-system coordination, and real-time decision execution that static scripts cannot sustain.',
    capabilities: [
      'Autonomous agents tuned to assist QAOA and QUBO combinatorial optimization pipelines',
      'Multi-agent collaboration for telecom spectrum management, avionics telemetry validation, and healthcare research',
      'Enterprise workflow automation spanning automated software testing, HR operations, resume screening, and intelligent chatbots',
      'Integration with automation engines including n8n and multi-modal content/operations pipelines',
    ],
    technologies: ['Agentic AI', 'Multi-Agent Orchestration', 'QAOA / QUBO Integration', 'n8n Workflow Automation', 'Enterprise APIs'],
    applications: [
      'Telecommunications self-healing mesh and traffic coordination',
      'Avionics telemetry fault isolation and validation',
      'Automated software testing & enterprise QA pipelines',
      'HR operations, hospitality, e-commerce & real estate automation',
    ],
    visualMode: 'agents',
    featured: true,
  },
  {
    slug: 'hybrid-quantum-compilation-stack',
    name: 'Hybrid Quantum Optimization & Compilation Stack',
    category: 'Quantum Software & Simulation Engineering',
    tagline: 'Modular algorithmic software and simulation pipelines translating mathematical models into optimized quantum circuits.',
    overview:
      'TechworldQuantumAI’s engineering software stack provides structured implementations and simulation workflows across foundational, optimization, chemistry, machine learning, and cryptographic quantum algorithms, compatible with open-source frameworks including IBM Qiskit.',
    businessProblem:
      'Moving from high-level business optimization or chemistry problems to low-depth, hardware-aware quantum circuits requires deep mathematical formulation, circuit compilation, and iterative simulation expertise.',
    capabilities: [
      'Structured problem-to-QUBO and Hamiltonian formulation workflows',
      'Algorithmic implementations spanning VQE, QAOA, Grover, Shor, QFT, QPE, QSVM, and QNN',
      'Automated neural circuit translation concepts converting algorithm descriptions toward pulse-level control sequences',
      'End-to-end simulation and benchmarking pipelines compatible with IBM Qiskit',
    ],
    technologies: ['IBM Qiskit Ecosystem', 'Variational Circuit Compilation', 'QUBO / Ising Modeling', 'Error Mitigation Workflows', 'Python / Hybrid HPC'],
    applications: [
      'Logistics route & Max-Cut network optimization',
      'VQE molecular energy & drug discovery research',
      'Quantitative financial portfolio modeling',
      '5G/4G cellular tower combinatorial optimization',
    ],
    visualMode: 'compiler',
    featured: true,
  },
  {
    slug: 'enterprise-quantum-enablement',
    name: 'Enterprise Quantum & AI Technical Enablement',
    category: 'Corporate R&D Capability Transfer',
    tagline: 'Structured executive and engineering capability-transfer programs equipping enterprise teams and research faculty for quantum readiness.',
    overview:
      'Alongside direct R&D and product engineering, TechworldQuantumAI delivers technical enablement programs for industrial experts, engineering teams, and university faculty—demystifying quantum algorithms, Qiskit simulation, and AI automation systems.',
    businessProblem:
      'Organizations adopting quantum computing and agentic AI face an acute shortage of engineers fluent in both quantum mathematical foundations and production AI tooling.',
    capabilities: [
      'Stepwise mathematical and physics-grounded quantum algorithm enablement (17+ core algorithms)',
      'Hands-on IBM Qiskit simulator labs and hybrid algorithm prototyping',
      'Practical AI automation workshops covering agentic workflows and enterprise tooling',
      'Accessible multi-lingual technical instruction (English & Telugu) for regional and institutional ecosystems',
    ],
    technologies: ['Qiskit Simulation Labs', 'Mathematical Algorithm Modules', 'Agentic AI Tooling', 'Enterprise R&D Workshops'],
    applications: [
      'Upskilling corporate R&D and software engineering teams',
      'University faculty and academic-industry research alignment',
      'Preparing multidisciplinary teams for Quantum Valley initiatives',
    ],
    visualMode: 'enablement',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'hfss-quantum-hardware-simulation',
    title: 'Quantum Hardware & HFSS Electromagnetic Simulation',
    category: 'Quantum Computing',
    summary:
      'Chip-level fidelity modeling of superconducting quantum hardware using High-Frequency Structure Simulation (HFSS) and electromagnetic cavity analysis.',
    overview:
      'A foundational hardware R&D initiative utilizing electromagnetic and High-Frequency Structure Simulators (HFSS) to analyze microwave resonators, qubit coupling geometries, and electromagnetic crosstalk prior to physical fabrication.',
    problemStatement:
      'Superconducting quantum processors are highly sensitive to electromagnetic interference, cavity mode losses, and geometric imperfections that degrade coherence times and gate fidelity.',
    approach:
      'Construct detailed 3D electromagnetic models of superconducting qubit chips and readout resonators using HFSS-class high-frequency simulation methodologies to evaluate S-parameters, field distributions, and chip-level fidelity.',
    technologies: ['HFSS Simulation', 'Electromagnetic Modeling', 'Superconducting Qubit Physics', 'Microwave Resonator Analysis'],
    implementation: [
      '3D geometric modeling of transmon qubit pads, coplanar waveguides, and coupling capacitors',
      'High-frequency electromagnetic field and eigenmode extraction',
      'Analysis of radiative losses and inter-qubit crosstalk mitigation strategies',
      'Iterative design refinement for improved simulated coherence budgets',
    ],
    verifiedScopeNote: 'Active core R&D objective of TechworldQuantumAI in quantum hardware simulation.',
    visualType: 'processor',
    featured: true,
  },
  {
    slug: 'cryogenic-control-hybrid-qpu',
    title: 'Cryogenic Control Synthesizer & Hybrid QPU Architecture',
    category: 'Quantum Computing',
    summary:
      'Integrated hardware-software architecture bridging classical compute clusters with cryogenic superconducting processor control and dynamic error mitigation.',
    overview:
      'Engineering architecture focused on low-latency interfaces between classical compute infrastructure and cryogenic quantum control stacks, supporting adaptive circuit scheduling, pulse compilation, and error mitigation.',
    problemStatement:
      'Coordinating classical optimization loops with cryogenic quantum hardware requires ultra-low latency readout, low thermal distortion control lines, and circuit-depth reduction to combat decoherence.',
    approach:
      'Design a unified hybrid workflow combining classical cluster scheduling, automated gate-to-pulse compilation, and dynamic error mitigation protocols for superconducting processor architectures.',
    technologies: ['Hybrid QPU Architecture', 'Cryogenic Control Engineering', 'Error Mitigation', 'Circuit Synthesis'],
    implementation: [
      'Low-latency classical-to-quantum control interface modeling',
      'Automated gate pulse translation to reduce effective circuit depth',
      'Real-time state readout feedback loops for variational algorithms',
      'Superconducting architecture noise mitigation workflows',
    ],
    verifiedScopeNote: 'Documented under TechworldQuantumAI Quantum Infrastructure & Flagship Engineering architecture.',
    visualType: 'processor',
    featured: true,
  },
  {
    slug: 'topological-qubit-memory-research',
    title: 'Exploratory Topological Qubit & Quantum Memory Research',
    category: 'Quantum Computing',
    summary:
      'Exploratory research investigating topological qubit stability, high-density quantum memory concepts, and hybrid quantum-classical chemistry simulations.',
    overview:
      'Forward-looking research stream examining fault-tolerant physical paradigms beyond standard superconducting encodings, alongside quantum memory and molecular simulation techniques.',
    problemStatement:
      'Scaling quantum computers toward fault-tolerant regimes demands long-lived quantum memory and physical encodings intrinsically resistant to local environmental noise.',
    approach:
      'Investigate theoretical and simulated models of topological stability, surface/Steane/Shor error-correcting codes, and hybrid quantum-classical algorithms for chemical systems.',
    technologies: ['Topological Qubit Concepts', 'Surface & Steane Codes', 'Quantum Memory', 'Hybrid Chemistry Algorithms'],
    implementation: [
      'Comparative analysis of quantum error-correcting codes (Shor, Steane, Surface)',
      'Exploratory stability modeling for topological encoding schemes',
      'Integration of error-mitigated simulation techniques for molecular Hamiltonians',
    ],
    verifiedScopeNote: 'Exploratory R&D focus area documented in TechworldQuantumAI Research & Engineering portfolio.',
    visualType: 'processor',
  },
  {
    slug: 'quantumgpt-rag-platform',
    title: 'QuantumGPT — Domain-Adapted RAG & Generative Engine',
    category: 'AI',
    summary:
      'Proprietary generative transformer and Retrieval-Augmented Generation product tailored for quantum physics datasets, circuit syntax, and linear algebra.',
    overview:
      'Flagship generative AI engineering effort creating an authoritative technical assistant capable of reasoning over specialized quantum computing literature, circuit specifications, and simulation workflows.',
    problemStatement:
      'Technical R&D organizations lack specialized generative systems grounded in rigorous physical simulation data and quantum algorithmic syntax.',
    approach:
      'Architect a domain-adapted RAG pipeline pairing curated quantum computing corpora, linear algebra tooling, and circuit syntax validation with transformer inference.',
    technologies: ['Retrieval-Augmented Generation (RAG)', 'Domain-Adapted Transformers', 'Quantum Circuit Syntax', 'Vector Knowledge Retrieval'],
    implementation: [
      'Structured ingestion of quantum algorithm specifications and simulation datasets',
      'Domain-specific retrieval ranking for mathematical and circuit queries',
      'Interactive workflow integration for quantum software engineers and researchers',
    ],
    verifiedScopeNote: 'Flagship proprietary product in TechworldQuantumAI’s Strategic Objectives and AI portfolio.',
    visualType: 'neural',
    featured: true,
  },
  {
    slug: 'automated-quantum-circuit-neural-compiler',
    title: 'Automated Quantum Circuit Neural Compiler',
    category: 'AI',
    summary:
      'Neural compilation research converting high-level quantum algorithm descriptions into optimized gate and pulse-level control sequences.',
    overview:
      'Bridging AI and quantum software engineering through intelligent neural compilers that assist in translating mathematical algorithm specifications into hardware-efficient circuit and pulse sequences.',
    problemStatement:
      'Manual quantum circuit synthesis and hardware-specific transpilation are complex, error-prone, and often yield excessive circuit depth on noisy intermediate-scale hardware.',
    approach:
      'Apply machine learning and agentic optimization techniques to explore compact gate decompositions and pulse-level sequences while preserving target unitary behavior.',
    technologies: ['Neural Compilers', 'Pulse-Level Control', 'Circuit Depth Optimization', 'Quantum-AI Integration'],
    implementation: [
      'Parsing high-level mathematical algorithm specifications into intermediate quantum representations',
      'AI-guided gate synthesis and circuit depth compression',
      'Validation via quantum statevector and noisy backend simulators',
    ],
    verifiedScopeNote: 'Documented under TechworldQuantumAI Artificial Intelligence & QuantumGPT research initiatives.',
    visualType: 'neural',
  },
  {
    slug: 'autonomous-industrial-enterprise-ai-pipeline',
    title: 'Real-Time Autonomous Diagnostics & Enterprise AI Automation',
    category: 'AI',
    summary:
      'High-throughput neural diagnostics and multi-domain AI automation pipelines across software testing, HR operations, hospitality, e-commerce, and real estate.',
    overview:
      'Enterprise AI engineering initiative delivering autonomous workflow orchestration, intelligent chatbots, automated software testing, and real-time industrial signal diagnostics.',
    problemStatement:
      'Enterprises across IT and non-IT sectors lose substantial operational velocity to manual testing, high-volume HR resume screening, fragmented hospitality workflows, and delayed industrial diagnostics.',
    approach:
      'Deploy specialized autonomous AI agents and workflow engines (including n8n and custom neural pipelines) engineered for low-latency signal analysis and end-to-end business process automation.',
    technologies: ['Autonomous AI Agents', 'Real-Time Neural Diagnostics', 'Automated Software Testing', 'HR Automation', 'n8n Orchestration'],
    implementation: [
      'Automated software QA test generation and execution agents',
      'Intelligent HR operations and automated resume screening pipelines',
      'Domain chatbots and operations automation for hospitality, e-commerce, and real estate',
      'Low-latency neural pipelines for industrial telemetry diagnostics',
    ],
    verifiedScopeNote: 'Documented across TechworldQuantumAI About Us, AI Services, and Flagship Deployments.',
    visualType: 'neural',
  },
  {
    slug: 'quantum-drug-discovery-vqe-grover',
    title: 'Quantum Drug Discovery, VQE Molecular Modeling & RNA Analysis',
    category: 'Medical',
    summary:
      'Applying Variational Quantum Eigensolver (VQE), Grover search, and quantum modeling toward molecular energy simulation and higher-accuracy RNA research.',
    overview:
      'Healthcare and life-sciences R&D applying hybrid quantum algorithms to simulate molecular ground-state energies, accelerate chemical compound database search, and improve RNA structural analysis.',
    problemStatement:
      'Accurate simulation of molecular orbitals and screening of vast chemical libraries remain computationally prohibitive on classical hardware alone.',
    approach:
      'Combine VQE variational circuits for molecular Hamiltonian energy estimation with Grover search formulations for compound screening and quantum-assisted RNA modeling.',
    technologies: ['VQE', "Grover's Algorithm", 'Molecular Hamiltonians', 'RNA Modeling', 'Healthcare AI Agents'],
    implementation: [
      'Mapping molecular electronic structures onto qubit Hamiltonians',
      'Parameterized VQE ansatz optimization for ground-state energy approximation',
      'Grover oracle formulations for chemical database search acceleration concepts',
      'High-accuracy RNA structural modeling research pipeline',
    ],
    verifiedScopeNote: 'Core Medical & Drug Discovery R&D program documented on TechworldQuantumAI Medical and About Us pages.',
    visualType: 'molecular',
    featured: true,
  },
  {
    slug: 'quantum-logistics-qaoa-maxcut',
    title: 'Quantum Logistics Routing & Max-Cut Network Optimization',
    category: 'Logistics',
    summary:
      'Route optimization, fleet scheduling, and network bottleneck segmentation using QAOA, QUBO modeling, and Max-Cut graph partitioning.',
    overview:
      'Applied quantum optimization solution targeting complex multi-node logistics networks, transforming delivery routing and load-balancing problems into QUBO and Max-Cut formulations.',
    problemStatement:
      'Large-scale routing, fleet allocation, and regional hub balancing exhibit combinatorial explosion, resulting in suboptimal routes, congestion bottlenecks, and higher delivery overhead.',
    approach:
      'Encode logistics graphs into QUBO matrices and apply QAOA and Max-Cut partitioning—augmented by autonomous AI agents—to explore optimal network splits and delivery paths simultaneously.',
    technologies: ['QAOA', 'QUBO Modeling', 'Max-Cut Partitioning', 'Autonomous Optimization Agents', 'Graph Theory'],
    implementation: [
      'Graph representation of depots, hubs, fleet capacities, and transit edges',
      'QUBO formulation of routing and scheduling constraints',
      'Max-Cut segmentation to isolate bottlenecks and balance regional loads',
      'Hybrid quantum-classical QAOA circuit simulation and parameter optimization',
    ],
    verifiedScopeNote: 'Documented in TechworldQuantumAI Quantum Logistics division and Home strategic objectives.',
    visualType: 'routing',
    featured: true,
  },
  {
    slug: '5g-4g-telecom-tower-multi-agent-mesh',
    title: '5G/4G Telecom Tower Optimization & Autonomous Mesh Networks',
    category: 'Telecom',
    summary:
      'Combinatorial 5G/4G cellular tower optimization paired with multi-agent AI for autonomous spectrum allocation, dynamic traffic rerouting, and self-healing mesh topologies.',
    overview:
      'Telecommunications R&D unifying quantum optimization for cellular infrastructure planning with autonomous multi-agent AI for resilient, self-managing network operations.',
    problemStatement:
      'Modern 5G/4G networks must simultaneously optimize tower coverage, mitigate interference, manage dynamic traffic loads, and maintain service continuity during node faults.',
    approach:
      'Formulate tower placement and resource allocation as combinatorial optimization models while deploying multi-agent AI systems for decentralized spectrum management and self-healing mesh coordination.',
    technologies: ['5G/4G Tower Optimization', 'Multi-Agent AI', 'QUBO / QAOA', 'Dynamic Spectrum Allocation', 'Self-Healing Mesh'],
    implementation: [
      'Cellular coverage and interference graph modeling for tower optimization',
      'Multi-agent spectrum allocation and dynamic congestion rerouting simulations',
      'Self-healing mesh fault detection and automated topology recovery workflows',
    ],
    verifiedScopeNote: 'Core Telecommunications R&D pillar documented across Home, About Us, and Research & Engineering pages.',
    visualType: 'telecom',
    featured: true,
  },
  {
    slug: 'post-quantum-cryptography-secure-comms',
    title: 'Post-Quantum Cryptography & Quantum-Secured Communications',
    category: 'Cryptography',
    summary:
      'Securing enterprise telecom and satellite channels through post-quantum cryptographic algorithms, QKD protocols (BB84/B92/E91), and AI-driven threat detection.',
    overview:
      'Cybersecurity and quantum communications R&D combining quantum-resistant encryption research with optical/satellite quantum key distribution protocols and AI security analytics.',
    problemStatement:
      'Future fault-tolerant quantum computers threaten legacy RSA and elliptic-curve cryptography, putting sensitive telecom, defense, and enterprise data channels at long-term risk.',
    approach:
      'Design layered quantum-safe communication architectures integrating post-quantum cryptographic schemes, BB84/B92/E91 protocol modeling, and AI-powered signal and intrusion detection.',
    technologies: ['Post-Quantum Cryptography', 'BB84 / B92 / E91 QKD', 'Quantum Teleportation', 'Satellite Security', 'AI Threat Detection'],
    implementation: [
      'Evaluation of post-quantum cryptographic algorithms for communication channels',
      'Protocol simulation of BB84, B92, and E91 quantum key exchange',
      'AI-driven anomaly detection and signal optimization for satellite and telecom security',
    ],
    verifiedScopeNote: 'Documented in TechworldQuantumAI Cryptography, Quantum Computing, and Combinational Quantum-AI Projects.',
    visualType: 'crypto',
  },
  {
    slug: 'quantitative-finance-quantum-portfolio',
    title: 'Quantitative Finance & Quantum Portfolio Optimization',
    category: 'Optimization',
    summary:
      'Quantum algorithm design, simulation testing, and performance evaluation for dynamic multi-asset financial portfolio modeling.',
    overview:
      'Applied financial engineering initiative leveraging quantum optimization workflows to construct, simulate, and refine constrained portfolio allocation strategies.',
    problemStatement:
      'Balancing expected returns, risk covariances, diversification limits, and transaction constraints across large asset universes poses a difficult combinatorial optimization problem.',
    approach:
      'Execute a structured three-stage workflow—Algorithm Design, Simulation Tests, and Performance Review—mapping financial constraints into quantum optimization Hamiltonians.',
    technologies: ['QUBO Financial Modeling', 'QAOA', 'Quantum Amplitude Estimation', 'Simulation Benchmarking'],
    implementation: [
      'Algorithm design tailored for risk-adjusted portfolio selection',
      'Extensive quantum simulation testing across synthetic and historical market scenarios',
      'Comparative performance review and iterative strategy refinement',
    ],
    verifiedScopeNote: 'Documented in TechworldQuantumAI Portfolio and Home Applied Quantum R&D objectives.',
    visualType: 'routing',
  },
  {
    slug: 'avionics-deterministic-agentic-validation',
    title: 'Avionics & Aerospace Deterministic Agentic Validation',
    category: 'Other Technology Projects',
    summary:
      'Deterministic flight system monitoring, automated telemetry fault isolation, and adaptive flight control validation using multi-agent AI.',
    overview:
      'Specialized engineering initiative bringing deterministic, auditable multi-agent AI validation frameworks to aerospace and avionics telemetry monitoring and defense communications.',
    problemStatement:
      'Aerospace and avionics environments require strict determinism, traceability, and rapid fault isolation across dense telemetry streams that standard non-deterministic AI models cannot satisfy.',
    approach:
      'Architect deterministic multi-agent systems with strict state validation, automated telemetry fault isolation pipelines, and adaptive flight-control verification routines.',
    technologies: ['Deterministic Agentic AI', 'Avionics Telemetry Diagnostics', 'Automated Control Validation', 'Defense Communications'],
    implementation: [
      'Deterministic telemetry monitoring and rule-verified anomaly flagging',
      'Automated fault isolation across multi-channel avionics data feeds',
      'Adaptive validation agents supporting flight control test scenarios',
    ],
    verifiedScopeNote: 'Documented under TechworldQuantumAI Agentic AI in Domain Applications (Avionics & Aerospace).',
    visualType: 'neural',
  },
  {
    slug: 'quantum-ai-energy-metro-sensing',
    title: 'Quantum-AI Energy Networks, Battery Systems & Metro Sensing',
    category: 'Other Technology Projects',
    summary:
      'Optimizing battery management, electrical grid efficiency, satellite sensing, and metro electrical network monitoring with Quantum-AI integration.',
    overview:
      'Combinational Quantum Computing and Artificial Intelligence research focused on energy systems, intelligent battery optimization, and quantum-enhanced metro and satellite sensing.',
    problemStatement:
      'Urban metro power networks and modern battery storage fleets require real-time load optimization and high-precision sensor monitoring to extend asset longevity and prevent grid faults.',
    approach:
      'Combine AI sensor analytics with quantum optimization and quantum sensing concepts to monitor electrical flows, optimize battery utilization, and improve remote sensing accuracy.',
    technologies: ['Quantum Sensing', 'Energy Grid Optimization', 'Battery Management AI', 'Metro Network Analytics', 'Satellite Remote Sensing'],
    implementation: [
      'AI sensor pipelines monitoring electrical flow across metro power systems',
      'Battery lifecycle and load-balancing optimization algorithms',
      'Quantum-AI remote sensing analysis (including variational quantum regression and QCNN concepts)',
    ],
    verifiedScopeNote: 'Documented in TechworldQuantumAI Combinational Quantum & AI Projects and About Us Energy Sector R&D.',
    visualType: 'telecom',
  },
];

export const VERIFIED_TEAM: TeamMember[] = [
  {
    id: 'kh',
    name: 'KH',
    designation: 'Founder, Technical & CEO',
    expertise: [
      'Quantum Computing Strategy',
      'Quantum Hardware Simulation (HFSS)',
      'Enterprise AI & QuantumGPT Architecture',
      'Applied R&D Leadership',
    ],
    biography:
      'Founder and Chief Executive Officer leading TechworldQuantumAI’s technical vision across Quantum Computing hardware simulation, applied industry R&D, Post-Quantum Cryptography, and enterprise Agentic AI systems.',
    initials: 'KH',
  },
  {
    id: 'sriram',
    name: 'Sriram',
    designation: 'Co-Founder, CTO, Research & Analyst',
    expertise: [
      'Quantum Algorithms & Optimization (QAOA, QUBO, VQE)',
      'Artificial Intelligence & Multi-Agent Systems',
      'Applied Research & Technical Analysis',
      'Cross-Domain Quantum-AI Integration',
    ],
    biography:
      'Co-Founder and Chief Technology Officer driving deep technical research, algorithmic analysis, and cross-domain Quantum-AI engineering across telecommunications, healthcare, logistics, finance, and avionics.',
    initials: 'SR',
  },
];

export const VERIFIED_PARTNERSHIPS = {
  primaryPartner: {
    name: 'KwantumG',
    website: 'https://www.kwantumg.com',
    description:
      'Strategic technology and research collaboration advancing quantum computing research, published academic papers, enterprise engagements, and university partnerships.',
  },
  publishedPapers: [
    {
      title: 'Quantum blockchain: Trends, technologies, and future directions',
      domain: 'Quantum Security & Distributed Systems',
    },
    {
      title: 'Remote sensing of urbanization using machine learning and variational quantum regression',
      domain: 'Quantum Machine Learning & Remote Sensing',
    },
    {
      title: 'An Evaluation of FRQI and NEQR Encoding Using QCNN for Forecasting Tropical Cyclone Intensity',
      domain: 'Quantum Computer Vision & Climate Analytics',
    },
  ],
  listedEngagements: [
    { name: 'VIPS-TC, New Delhi', type: 'Academic / Institutional Engagement' },
    { name: 'Fintech Company, Chandigarh', type: 'Enterprise Financial Technology Engagement' },
  ],
  academicMousSummary: '12 Colleges and Universities (MOUs listed in partnership portfolio)',
};

export const AMARAVATI_QUANTUM_VALLEY = {
  title: 'Amaravati Quantum Valley (AQV)',
  subtitle: 'A Strategic Quantum Technology Ecosystem in Amaravati, Andhra Pradesh',
  disclaimer:
    'Ecosystem Context Notice: Amaravati Quantum Valley is a strategic initiative led by the Government of Andhra Pradesh with broader industry and academic stakeholders. TechworldQuantumAI independently highlights, aligns its regional R&D vision with, and contributes technical commentary on this ecosystem—without claiming official government endorsement or formal state partnership.',
  milestones: [
    {
      date: 'February 7, 2026',
      title: 'Foundation Stone Inauguration',
      detail:
        'Foundation stone laid in Amaravati by Hon’ble Chief Minister N. Chandrababu Naidu, Nara Lokesh, and Union Ministers Dr. Pemmasani Chandrasekhar and Dr. Jitendra Singh alongside ecosystem participants including L&T, IBM, TCS, and quantum startups.',
    },
    {
      date: 'April 14, 2026 (World Quantum Day)',
      title: 'Quantum Reference Test Beds (1S & 1Q)',
      detail:
        'Inauguration of Amaravati’s Quantum Reference Test Beds (1S and 1Q), highlighted among leading global reference test-bed initiatives, alongside the Andhra Pradesh Government’s ₹100 Crore incentive announcement for future Nobel Prize laureates.',
    },
    {
      date: 'Target: December 2026',
      title: 'Dedicated Quantum Valley Infrastructure',
      detail:
        'Tenders initiated for constructing dedicated quantum hardware laboratories, research centers, and high-performance computing facilities envisioned for completion by December 2026.',
    },
  ],
  pillars: [
    {
      title: 'World-Class Quantum Infrastructure',
      description:
        'Envisioned to host state-of-the-art quantum hardware laboratories, cryogenic research facilities, and high-performance computing clusters.',
    },
    {
      title: 'Global Research & Startup Convergence',
      description:
        'Designed to attract international researchers, enterprise technology leaders, and deep-tech startups working across quantum computing, communication, and advanced materials.',
    },
    {
      title: 'Academic–Industry Collaboration',
      description:
        'Focused on bridging university research centers with industrial commercialization to cultivate skilled quantum engineers and breakthrough intellectual property.',
    },
    {
      title: 'TechworldQuantumAI Ecosystem Alignment',
      description:
        'TechworldQuantumAI aligns its quantum hardware simulation, QuantumGPT, and applied R&D capabilities with the growing regional talent and innovation momentum in Andhra Pradesh.',
    },
  ],
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'agentic-ai-multi-domain-2026',
    title: 'Unlocking the Future: Agentic AI Across Quantum Computing, Telecom, Avionics, Healthcare & Finance',
    category: 'Agentic AI',
    date: 'April 24, 2026',
    source: 'TechworldQuantumAI Research Insights',
    isCompanyInsight: true,
    summary:
      'Exploring how autonomous multi-agent AI frameworks are engineered to enhance quantum algorithms (QAOA/QUBO) and automate high-stakes workflows across telecom, avionics, healthcare, and finance.',
    keyPoints: [
      'Designing specialized AI agents tailored for Quantum Computing combinatorial solvers',
      'Autonomous multi-agent coordination in 5G/4G telecom mesh and avionics telemetry validation',
      'Cross-industry deployment spanning healthcare research and quantitative financial workflows',
    ],
  },
  {
    id: 'ibm-cisco-quantum-networking',
    title: 'IBM & Cisco Collaboration Toward Interconnected Fault-Tolerant Quantum Networks',
    category: 'Quantum Computing',
    date: 'November 2025 (Reported on TechworldQuantumAI News)',
    source: 'Industry Ecosystem Coverage — IBM & Cisco Announcement',
    isCompanyInsight: false,
    summary:
      'IBM and Cisco are collaborating to build networks of interconnected, fault-tolerant quantum computers—laying architectural groundwork for a distributed quantum internet.',
    keyPoints: [
      'Targets a proof-of-concept within five years, with broader deployment anticipated in the early 2030s',
      'IBM advances QPUs and QNUs converting stationary quantum states into flying qubits for networking',
      'Cisco develops quantum data-center distribution, software protocols, and long-distance microwave-optical transducers',
      'Enables distributed, scalable quantum computing beyond single-processor hardware limits alongside academic co-funding',
    ],
  },
  {
    id: 'ntt-optqc-optical-quantum',
    title: 'NTT & OptQC Partner on Room-Temperature Optical Quantum Computing Roadmap',
    category: 'Quantum Research',
    date: 'November 2025 (Reported on TechworldQuantumAI News)',
    source: 'Industry Ecosystem Coverage — NTT & OptQC Announcement',
    isCompanyInsight: false,
    summary:
      'NTT and OptQC are joining forces to build photonic optical quantum computers capable of operating at room temperature without cryogenic cooling infrastructure.',
    keyPoints: [
      'Combines NTT’s IOWN optical amplification, multiplexing, and error-correction expertise with OptQC’s 25 years of University of Tokyo photonic research',
      'Five-year roadmap targets early industrial validation and a 1-million-qubit optical quantum computer goal by 2030',
      'Promises dramatically lower power consumption and simpler facility infrastructure for drug discovery, finance, and climate modeling',
    ],
  },
  {
    id: 'aqv-testbeds-2026',
    title: 'Amaravati Quantum Valley Marks World Quantum Day with Reference Test Beds (1S & 1Q)',
    category: 'Industry Technology',
    date: 'April 14, 2026',
    source: 'Regional Ecosystem Coverage — Andhra Pradesh Quantum Initiative',
    isCompanyInsight: false,
    summary:
      'Following the February 2026 foundation stone ceremony, Amaravati Quantum Valley unveiled its Quantum Reference Test Beds (1S and 1Q), reinforcing Andhra Pradesh’s quantum innovation roadmap.',
    keyPoints: [
      'Foundation stone laid February 7, 2026 with state and central leadership alongside industry stakeholders',
      'World Quantum Day inauguration of 1S and 1Q reference test beds in Amaravati',
      'Dedicated research and hardware campus targeted for completion in December 2026',
    ],
  },
  {
    id: 'quantum-ai-insights-innovations',
    title: 'Unlocking Quantum AI: Insights, Hybrid Algorithms, and Enterprise Automation',
    category: 'Quantum Optimization',
    date: 'May 8, 2024',
    source: 'TechworldQuantumAI Research Insights',
    isCompanyInsight: true,
    summary:
      'Examining the practical convergence of quantum algorithms, AI automation tooling, and hybrid optimization architectures for enterprise technology teams.',
    keyPoints: [
      'Bridging mathematical quantum algorithms with accessible simulation workflows',
      'Combining AI workflow automation with quantum machine learning concepts',
      'Preparing engineering teams for next-generation hybrid quantum-AI deployments',
    ],
  },
];

export const CAREER_PATHWAYS = [
  {
    domain: 'Quantum Algorithms & Optimization',
    focus: 'QAOA, QUBO, VQE, Grover, Max-Cut, and hybrid quantum-classical mathematical modeling.',
    skills: ['Linear Algebra & Quantum Mechanics', 'Qiskit / Quantum Simulation SDKs', 'Python & Scientific Computing', 'Combinatorial Optimization'],
    workModel: 'Hybrid / Research Collaboration',
  },
  {
    domain: 'Quantum Hardware & EM Simulation',
    focus: 'Electromagnetic modeling, High-Frequency Structure Simulation (HFSS), superconducting resonator analysis, and cryogenic control concepts.',
    skills: ['Electromagnetics & RF Engineering', 'HFSS / 3D Field Simulation', 'Superconducting Circuit Physics', 'Signal Integrity'],
    workModel: 'Lab / Hybrid Engineering',
  },
  {
    domain: 'Agentic AI & Generative Systems',
    focus: 'Multi-agent orchestration, Retrieval-Augmented Generation (QuantumGPT), automated testing, and enterprise AI workflows.',
    skills: ['LLM & RAG Architectures', 'Multi-Agent Frameworks', 'TypeScript / Python', 'n8n & Enterprise Automation'],
    workModel: 'Remote-Friendly / Hybrid',
  },
  {
    domain: 'Post-Quantum Security & Systems Engineering',
    focus: 'Quantum-safe cryptographic architectures, QKD protocol simulation (BB84/E91), and resilient telecom/avionics engineering.',
    skills: ['Applied Cryptography', 'Network & Telecom Protocols', 'Secure Distributed Systems', 'Cloud & Full-Stack Engineering'],
    workModel: 'Remote-Friendly / Hybrid',
  },
];
