import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, LayoutDashboard, Send } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Avantages', href: '#advantages' },
    { name: 'Tarifs', href: '#pricing' },
    { name: 'Créer mon site', href: '#create', icon: Send },
    { name: 'Admin', href: '/admin', icon: LayoutDashboard },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-bottom border-white/5 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-lg shadow-brand-primary/20 group-hover:rotate-12 transition-transform">
            <ShoppingCart className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            E-Shop<span className="text-brand-primary">Forge</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href.startsWith('#') && location.pathname !== '/' ? `/${link.href}` : link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-primary flex items-center gap-2",
                location.pathname === link.href ? "text-brand-primary" : "text-slate-400"
              )}
              onClick={() => {
                if (link.href.startsWith('#') && location.pathname === '/') {
                  document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {link.icon && <link.icon size={16} />}
              {link.name}
            </Link>
          ))}
          <button
            onClick={() => document.getElementById('create')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary py-2 px-5 text-sm"
          >
            Commencer
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-400"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-dark border-y border-white/5 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-lg font-medium text-slate-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="btn-primary w-full mt-4">Commencer mon projet</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
