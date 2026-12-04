# TechworldQuantumAI — Next-Generation 3D Corporate Website

> **Tomorrow's Technology · Engineering Tomorrow Through Quantum Intelligence.**

Official redesigned 3D enterprise corporate website for **TechworldQuantumAI**, integrating the official Techworld Quantum Computing brand emblem (`public/assets/techworldquantumai-logo.webp`) and showcasing Quantum Computing, Artificial Intelligence, Telecommunications (4G/5G/6G & Tower Optimization), HFSS Hardware Simulation, Quantum Algorithms & Optimization (QAOA, QUBO, VQE, Grover, Max-Cut), Post-Quantum Cryptography, QuantumGPT, Autonomous AI Agents, and Industry Solutions.

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS v4
- **3D & Motion:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Framer Motion, GSAP
- **Icons:** Lucide React
- **Backend & Hosting:** Firebase Authentication, Cloud Firestore, Cloud Storage, Firebase Hosting (`firebase.json`, `firestore.rules`, `storage.rules`)

## Key Features & Pages

- **Immersive 3D Hero & Visualizers:** Interactive 3D Superconducting Quantum Processor, HFSS Cavity & Cryogenic Stack Inspector, Multi-Agent AI Neural Network, 3D Molecular Model (VQE Drug Discovery), Logistics Max-Cut Graph, 5G Telecom Tower Mesh, Post-Quantum Cryptographic Lattice, and Amaravati Quantum Valley Campus Hologram — all with WebGL detection and reduced-motion static fallbacks.
- **Complete Enterprise Information Architecture:**
  - Home (`/`) & Corporate About Us (`/about`)
  - Technologies: Quantum Computing, Artificial Intelligence, Hardware Simulation (HFSS), Quantum Algorithms (with live interactive Max-Cut & Grover simulators), Post-Quantum Cryptography
  - Industry Solutions: Healthcare & Medical, Logistics, Telecommunications (5G/4G), Financial Services, Cybersecurity, Avionics & Defense Communication
  - Products: QuantumGPT, Autonomous Quantum-AI Agent Suite, Hybrid Quantum Optimization & Compilation Stack, Enterprise Technical Enablement (each with dedicated detail pages)
  - Projects & Portfolio: 13 verified initiatives filterable across 8 categories, with dedicated detail views
  - Amaravati Quantum Valley, Verified Collaborations (KwantumG & published papers), Executive Leadership Team, Breaking Technology News, Transparent Careers & Resume Upload, Multi-Type Business Inquiry Contact Desk, and Firebase Role-Based Admin Dashboard (`/admin`)

## Local Setup

```bash
npm install
cp .env.example .env
# Populate VITE_FIREBASE_* keys in .env (never commit .env)
npm run dev
```

## Production Build & Type Verification

```bash
npm run typecheck
npm run build
npm run preview
```

## Firebase Hosting & Security Rules Deployment

1. Copy `.env.example` to `.env` and fill in your Firebase Web App credentials.
2. Select your authorized Firebase project:
   ```bash
   firebase use <your-project-id>
   ```
3. Build and deploy Hosting, Firestore Security Rules, and Storage Security Rules:
   ```bash
   npm run build
   firebase deploy --only hosting,firestore:rules,storage:rules
   ```

## Security Practices

- Never commit `.env`, service account JSON files, or private keys.
- Public forms (`inquiries`, `careerApplications`, `newsletterSubscribers`) validate schema and sizes via `firestore.rules` and `storage.rules`; administrative reads/writes require authenticated Firebase Admin claims or `admins/{uid}` authorization.
