import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Mail, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import api from '../../lib/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post('/login', { email, password });
      localStorage.setItem('taswik-admin-token', response.data.token);
      localStorage.setItem('taswik-admin-auth', 'true');
      toast.success('Connexion réussie !');
      navigate('/admin');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Email ou mot de passe incorrect.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-slate-950">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(241,90,36,0.05),transparent_50%)]" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(34,62,78,0.2),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Taswik Manager" className="h-16 mx-auto mb-6" />
          <h1 className="text-3xl font-display font-bold">Content de vous <span className="text-brand-primary">revoir</span></h1>
          <p className="text-slate-400 mt-2">Accédez à votre espace d'administration.</p>
        </div>

        <div className="glass-dark p-8 rounded-[2.5rem] border-white/5 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-brand-primary/50 outline-none transition-all placeholder:text-slate-600"
                  placeholder="admin@taswik.dz"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-brand-primary/50 outline-none transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-brand-primary" />
                Se souvenir de moi
              </label>
              <button type="button" className="text-brand-primary font-bold hover:underline">Mot de passe oublié ?</button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-4 group"
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    Se connecter
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>
          </form>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5">
          <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-2xl p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-2 text-center">Accès Démo</p>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Email:</span>
              <code className="text-slate-300 font-mono">admin@taswik.dz</code>
            </div>
            <div className="flex justify-between items-center text-xs mt-1">
              <span className="text-slate-500">Pass:</span>
              <code className="text-slate-300 font-mono">admin123</code>
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-sm text-slate-500">
          Probleme d'accès ? <button className="text-brand-primary font-bold hover:underline">Contacter le support</button>
        </p>
      </motion.div>
    </div>
  );
}
