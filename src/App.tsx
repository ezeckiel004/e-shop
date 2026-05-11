/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { PlanProvider } from './context/PlanContext';
import Navbar from './components/layout/Navbar';
import Hero from './features/hero/Hero';
import Advantages from './features/features/Advantages';
import Pricing from './features/pricing/Pricing';
import MultiStepForm from './features/form/MultiStepForm';
import AdminDashboard from './features/admin/Dashboard';

function LandingPage() {
  return (
    <main className="bg-slate-950">
      <Hero />
      <Advantages />
      <Pricing />
      <MultiStepForm />

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <span className="text-white text-xs font-bold">E</span>
            </div>
            <span className="font-display font-bold text-lg">E-Shop Forge</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 E-Shop Forge Agency. Créé avec passion pour votre succès.
          </p>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <PlanProvider>
      <Router>
        <Toaster position="top-right" expand={false} richColors theme="dark" />
        <div className="min-h-screen bg-slate-950 text-slate-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </Router>
    </PlanProvider>
  );
}

