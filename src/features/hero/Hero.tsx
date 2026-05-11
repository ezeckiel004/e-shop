import { motion } from 'motion/react';
import { Rocket, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 blur-[120px] rounded-full animate-pulse delay-700" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold mb-6">
            <Sparkles size={14} />
            <span>L'agence n°1 du e-commerce sur mesure</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Donnez vie à votre <br />
            <span className="text-gradient">boutique idéale</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
            Nous forgeons des plateformes e-commerce premium, ultra-performantes et personnalisées pour propulser votre entreprise dans une nouvelle dimension.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.getElementById('create')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary group"
            >
              <span className="flex items-center gap-2">
                Commencer mon projet
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors font-medium">
              Voir nos réalisations
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-brand-primary">C</div>
              <span className="text-xs font-semibold">CIB</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-brand-secondary">D</div>
              <span className="text-xs font-semibold">Dahabia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-green-400">B</div>
              <span className="text-xs font-semibold">Baridimob</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Main Visual */}
          <div className="relative z-10 glass-dark p-4 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-accent/30 blur-3xl animate-bounce" />
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
              alt="E-commerce Dashboard"
              className="rounded-[2rem] shadow-inner"
            />
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -left-12 glass p-4 rounded-2xl border border-white/20 shadow-xl z-20"
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-500/20 p-2 rounded-lg text-green-400">
                <ShoppingBag size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Ventes</p>
                <p className="font-display font-bold">+12,450DZD</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -right-8 glass p-5 rounded-2xl border border-white/20 shadow-xl z-20"
          >
            <div className="flex items-center gap-3">
              <div className="bg-brand-primary/20 p-2 rounded-lg text-brand-primary">
                <Rocket size={24} />
              </div>
              <div>
                <p className="text-xs font-bold">Site Optimisé</p>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-4 h-1 rounded-full bg-brand-primary" />)}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
