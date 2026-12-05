import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { QuantumComputingPage } from './pages/technologies/QuantumComputingPage';
import { ArtificialIntelligencePage } from './pages/technologies/ArtificialIntelligencePage';
import { HardwareSimulationPage } from './pages/technologies/HardwareSimulationPage';
import { QuantumAlgorithmsPage } from './pages/technologies/QuantumAlgorithmsPage';
import { PostQuantumCryptoPage } from './pages/technologies/PostQuantumCryptoPage';
import { SolutionsOverviewPage } from './pages/solutions/SolutionsOverviewPage';
import { IndustryDetailPage } from './pages/solutions/IndustryDetailPage';
import { ProductsPage } from './pages/products/ProductsPage';
import { ProductDetailPage } from './pages/products/ProductDetailPage';
import { ProjectsPage } from './pages/projects/ProjectsPage';
import { ProjectDetailPage } from './pages/projects/ProjectDetailPage';
import { AmaravatiPage } from './pages/AmaravatiPage';
import { CollaborationsPage } from './pages/CollaborationsPage';
import { TeamPage } from './pages/TeamPage';
import { NewsPage } from './pages/NewsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { TelecommunicationsPage } from './pages/TelecommunicationsPage';
import { AutomotivePage } from './pages/AutomotivePage';
import { AIContentDigitalPage } from './pages/AIContentDigitalPage';

function NotFoundPage() {
  return (
    <div className="py-28 text-center px-6">
      <div className="inline-block px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 font-mono text-xs text-cyan-300 mb-4">
        404 // ROUTE NOT FOUND
      </div>
      <h1 className="font-display text-4xl font-bold text-white">Quantum State Collapsed</h1>
      <p className="mt-3 text-slate-400 max-w-md mx-auto">
        The requested page could not be located. Return to TechworldQuantumAI’s corporate homepage.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600"
      >
        Return Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Technology Divisions */}
          <Route path="/technologies/quantum-computing" element={<QuantumComputingPage />} />
          <Route path="/technologies/artificial-intelligence" element={<ArtificialIntelligencePage />} />
          <Route path="/technologies/telecommunications" element={<TelecommunicationsPage />} />
          <Route path="/technologies/hardware-simulation" element={<HardwareSimulationPage />} />
          <Route path="/technologies/quantum-algorithms" element={<QuantumAlgorithmsPage />} />
          <Route path="/technologies/post-quantum-cryptography" element={<PostQuantumCryptoPage />} />

          {/* Major Business Divisions */}
          <Route path="/telecommunications" element={<TelecommunicationsPage />} />
          <Route path="/automotive" element={<AutomotivePage />} />
          <Route path="/technologies/automotive" element={<AutomotivePage />} />
          <Route path="/solutions/automotive" element={<AutomotivePage />} />
          <Route path="/ai-content-digital" element={<AIContentDigitalPage />} />
          <Route path="/ai-content" element={<AIContentDigitalPage />} />
          <Route path="/digital-solutions" element={<AIContentDigitalPage />} />

          {/* Industry Solutions */}
          <Route path="/solutions" element={<SolutionsOverviewPage />} />
          <Route path="/solutions/telecommunications" element={<TelecommunicationsPage />} />
          <Route path="/solutions/:slug" element={<IndustryDetailPage />} />

          {/* Products */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />

          {/* Projects & Portfolio */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/portfolio" element={<ProjectsPage isPortfolioView />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />

          {/* Corporate, Ecosystem & Engagement */}
          <Route path="/amaravati-quantum-valley" element={<AmaravatiPage />} />
          <Route path="/collaborations" element={<CollaborationsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />

          {/* Legacy Source URL Compatibility Redirects */}
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="/our-team" element={<Navigate to="/team" replace />} />
          <Route path="/quantum-computing" element={<Navigate to="/technologies/quantum-computing" replace />} />
          <Route path="/artificial-intelligence" element={<Navigate to="/technologies/artificial-intelligence" replace />} />
          <Route path="/medical" element={<Navigate to="/solutions/healthcare" replace />} />
          <Route path="/logistics" element={<Navigate to="/solutions/logistics" replace />} />
          <Route path="/breaking-tech-news" element={<Navigate to="/news" replace />} />
          <Route path="/collaborationspartnerships" element={<Navigate to="/collaborations" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
