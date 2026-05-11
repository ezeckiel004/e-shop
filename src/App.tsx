/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { PlanProvider } from './context/PlanContext';
import Navbar from './components/layout/Navbar';
import Hero from './features/hero/Hero';
import Advantages from './features/features/Advantages';
import Pricing from './features/pricing/Pricing';
import MultiStepForm from './features/form/MultiStepForm';
import AdminDashboard from './features/admin/Dashboard';
import Login from './features/auth/Login';
import ProjectTracking from './features/tracking/ProjectTracking';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem('taswik-admin-auth') === 'true';
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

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
            <img src="/logo.png" alt="Taswik Manager" className="h-10 w-auto object-contain" />
            <span className="font-display font-bold text-lg">Taswik Manager</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 <a className="hover:text-brand-primary transition-colors" href="https://vibecro.com" target="new">VIBECRO SARL</a>.Créé avec passion pour votre succès.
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
          <Routes>
            {/* Landing Page with Navbar */}
            <Route path="/" element={<><Navbar /><LandingPage /></>} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/track" element={<><Navbar /><ProjectTracking /></>} />
            
            {/* Protected Admin Routes */}
            <Route 
              path="/admin"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Catch-all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </PlanProvider>
  );
}

