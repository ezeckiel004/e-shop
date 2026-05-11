import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, CheckCircle2, Clock, Play, FileText, ChevronRight } from 'lucide-react';
import api from '../../lib/api';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function ProjectTracking() {
  const [code, setCode] = useState('');
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    
    setLoading(true);
    setError('');
    setProject(null);
    
    try {
      const response = await api.get(`/projects/track/${code}`);
      setProject(response.data);
    } catch (err: any) {
      setError('Code de suivi invalide ou projet introuvable.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'Pending':
        return { icon: Clock, text: 'En attente de revue', color: 'text-amber-400', bg: 'bg-amber-400/10' };
      case 'In Progress':
        return { icon: Play, text: 'En cours de réalisation', color: 'text-blue-400', bg: 'bg-blue-400/10' };
      case 'Completed':
        return { icon: CheckCircle2, text: 'Projet livré', color: 'text-green-400', bg: 'bg-green-400/10' };
      default:
        return { icon: Clock, text: status, color: 'text-slate-400', bg: 'bg-slate-400/10' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Suivi de <span className="text-brand-primary">Projet</span>
          </motion.h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Entrez votre code de suivi reçu par email pour consulter l'état d'avancement de votre site e-commerce.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 rounded-[2.5rem] border-white/5 mb-8"
        >
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900 border border-white/10 text-lg font-mono outline-none focus:border-brand-primary transition-colors" 
                placeholder="Ex: TM-XXXXXXX"
              />
            </div>
            <button 
              disabled={loading}
              className="btn-primary py-4 px-8 flex items-center justify-center gap-2 min-w-[160px]"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Suivre'}
              {!loading && <ChevronRight size={20} />}
            </button>
          </form>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-red-400 text-sm text-center"
            >
              {error}
            </motion.p>
          )}
        </motion.div>

        <AnimatePresence>
          {project && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass p-8 rounded-[2.5rem] border-white/5 grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                    <FileText size={14} /> Détails du projet
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-slate-400">Site Web</p>
                      <p className="text-xl font-bold">{project.site_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Client</p>
                      <p className="font-medium">{project.full_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Date de demande</p>
                      <p className="font-medium">
                        {format(new Date(project.created_at), "dd MMMM yyyy", { locale: fr })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center md:items-end text-center md:text-right">
                  <div className={cn(
                    "p-6 rounded-[2rem] flex flex-col items-center gap-3 w-full max-w-[280px]",
                    getStatusInfo(project.status).bg
                  )}>
                    {(() => {
                      const Info = getStatusInfo(project.status);
                      return (
                        <>
                          <Info.icon size={48} className={Info.color} />
                          <span className={cn("text-lg font-bold", Info.color)}>
                            {Info.text}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Progress Stepper Visual */}
              <div className="glass p-8 rounded-[2.5rem] border-white/5">
                <div className="relative flex justify-between">
                  {['Pending', 'In Progress', 'Completed'].map((s, idx) => {
                    const currentStatusIdx = ['Pending', 'In Progress', 'Completed'].indexOf(project.status);
                    const isCompleted = idx < currentStatusIdx;
                    const isCurrent = idx === currentStatusIdx;
                    
                    return (
                      <div key={s} className="flex flex-col items-center relative z-10 flex-1">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                          isCompleted ? "bg-green-500 border-green-500 text-white" :
                          isCurrent ? "bg-brand-primary border-brand-primary text-white scale-125" :
                          "bg-slate-900 border-white/10 text-slate-500"
                        )}>
                          {isCompleted ? <CheckCircle2 size={20} /> : idx + 1}
                        </div>
                        <p className={cn(
                          "mt-4 text-[10px] font-bold uppercase tracking-widest",
                          isCurrent ? "text-white" : "text-slate-500"
                        )}>
                          {s === 'Pending' ? 'En attente' : s === 'In Progress' ? 'En cours' : 'Terminé'}
                        </p>
                      </div>
                    );
                  })}
                  {/* Progress Line */}
                  <div className="absolute top-5 left-0 w-full h-[2px] bg-white/5 -z-0" />
                  <div 
                    className="absolute top-5 left-0 h-[2px] bg-brand-primary transition-all duration-1000 -z-0" 
                    style={{ width: `${(['Pending', 'In Progress', 'Completed'].indexOf(project.status) / 2) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
