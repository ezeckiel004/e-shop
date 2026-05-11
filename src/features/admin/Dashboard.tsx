import React, { useState, useEffect, useMemo } from 'react';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  Search,
  Filter,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Phone,
  MessageSquare,
  TrendingUp,
  Briefcase,
  Settings,
  Palette,
  Layers,
  DollarSign,
  ChevronRight,
  LogOut
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '../../lib/utils';
import { ECommerceProject } from '../../types';


import api from '../../lib/api';

export default function AdminDashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const updateProjectStatus = async (projectId: number, status: string) => {
    try {
      await api.put(`/projects/${projectId}`, { status });
      toast.success('Statut mis à jour');
      fetchProjects();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  const deleteProject = async (projectId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return;
    try {
      await api.delete(`/projects/${projectId}`);
      toast.success('Projet supprimé');
      fetchProjects();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i));
    return last7Days.map(date => {
      const dayName = format(date, 'eee', { locale: fr });
      const count = projects.filter(p => isSameDay(new Date(p.created_at), date)).length;
      return { name: dayName, leads: count };
    });
  }, [projects]);

  const recentActivity = useMemo(() => {
    return projects
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 5)
      .map(p => ({
        id: p.id,
        title: `Nouveau prospect: ${p.site_name}`,
        subtitle: `${p.full_name} • ${p.plan}`,
        time: format(new Date(p.created_at), "HH:mm", { locale: fr }),
        date: format(new Date(p.created_at), "dd MMM", { locale: fr })
      }));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesFilter = filter === 'All' || p.status === filter;
      const matchesSearch =
        p.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.site_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tracking_code?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [projects, filter, searchTerm]);

  const stats = [
    { label: 'Demandes Totales', value: projects.length, trend: '+12.5%', icon: BarChart3, color: 'text-blue-400' },
    { label: 'En Révision', value: projects.filter(p => p.status === 'Pending').length, trend: '-2.4%', icon: Clock, color: 'text-amber-400' },
    { label: 'Clients Actifs', value: projects.filter(p => p.status === 'In Progress').length, trend: '+5.2%', icon: Users, color: 'text-brand-primary' },
    { label: 'Livrées', value: projects.filter(p => p.status === 'Completed').length, trend: '+18%', icon: CheckCircle, color: 'text-green-400' },
  ];

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('taswik-admin-auth');
      localStorage.removeItem('taswik-admin-token');
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Tableau de bord <span className="text-brand-primary">Admin</span></h1>
            <p className="text-slate-400">Gérez les demandes de création de sites e-commerce.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-sm font-medium flex items-center gap-2">
              <TrendingUp size={16} />
              Exporter
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-500 transition-all text-sm font-medium flex items-center gap-2"
            >
              <LogOut size={16} />
              Déconnexion
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-[2rem] border-white/5 relative overflow-hidden group"
            >
              <div className="flex justify-between items-start relative z-10">
                <div className={cn("p-3 rounded-2xl bg-slate-900 group-hover:scale-110 transition-transform", stat.color)}>
                  <stat.icon size={24} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                  stat.trend.startsWith('+') ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                )}>
                  {stat.trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4 relative z-10">
                <h3 className="text-slate-400 text-sm font-medium">{stat.label}</h3>
                <p className="text-3xl font-display font-bold mt-1">{stat.value}</p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl -mr-16 -mt-16 rounded-full" />
            </motion.div>
          ))}
        </div>

        {/* Charts & Table */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Chart */}
          <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border-white/5">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-display font-bold">Analyse des prospects</h3>
              <select className="bg-slate-900 border-white/10 rounded-lg text-xs font-bold px-3 py-1 outline-none">
                <option>7 derniers jours</option>
                <option>30 derniers jours</option>
              </select>
            </div>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    itemStyle={{ color: '#6366f1' }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="glass p-8 rounded-[2.5rem] border-white/5 flex flex-col">
            <h3 className="text-xl font-display font-bold mb-6">Activité récente</h3>
            <div className="space-y-6 flex-1 overflow-y-auto max-h-[300px] pr-2">
              {recentActivity.length > 0 ? recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold group-hover:text-brand-secondary transition-colors">{activity.title}</p>
                    <p className="text-xs text-slate-500">{activity.date} à {activity.time} • {activity.subtitle}</p>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-slate-500 text-center py-8">Aucune activité récente.</p>
              )}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
              Voir tout l'historique
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Projects Table */}
          <div className="lg:col-span-3 glass p-8 rounded-[3rem] border-white/5 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <h3 className="text-xl font-display font-bold">Demandes de projets</h3>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-sm outline-none focus:border-brand-primary transition-colors"
                    placeholder="Rechercher un projet..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Client</th>
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Site</th>
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Plan</th>
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Type</th>
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Statut</th>
                    <th className="pb-4 font-bold text-xs uppercase tracking-wider text-slate-500 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProjects.length > 0 ? filteredProjects.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedProject(p)}
                      className="hover:bg-white/5 transition-colors group cursor-pointer"
                    >
                      <td className="py-6 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center font-bold text-brand-primary text-lg overflow-hidden border border-white/5">
                            {p.logo_path ? (
                              <img src={`https://api.taswikmanager.com/storage/${p.logo_path}`} alt="Logo" className="w-full h-full object-contain" />
                            ) : (
                              p.full_name?.charAt(0) || 'U'
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{p.full_name}</p>
                            <p className="text-xs text-slate-500">{p.company || 'Individuel'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 px-4">
                        <p className="text-sm font-medium">{p.site_name}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">{p.domain || 'Pas de domaine'}</p>
                      </td>
                      <td className="py-6 px-4">
                        <div className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block",
                          p.plan === 'ELITE' ? "bg-amber-500/10 text-amber-500" :
                            p.plan === 'PRO' ? "bg-purple-500/10 text-purple-500" :
                              p.plan === 'STARTER' ? "bg-blue-500/10 text-blue-500" : "bg-white/5 text-slate-500"
                        )}>
                          {p.plan}
                        </div>
                      </td>
                      <td className="py-6 px-4 text-sm">{p.store_type}</td>
                      <td className="py-6 px-4">
                        <select
                          value={p.status}
                          onChange={(e) => updateProjectStatus(p.id, e.target.value)}
                          className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-900 border-none outline-none cursor-pointer",
                            p.status === 'Pending' ? "text-amber-500" :
                              p.status === 'In Progress' ? "text-blue-500" : "text-green-500"
                          )}
                        >
                          <option value="Pending">En attente</option>
                          <option value="In Progress">En cours</option>
                          <option value="Completed">Terminé</option>
                        </select>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => deleteProject(p.id)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-500 transition-all"
                          >
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-500">
                        Aucun projet trouvé. Les nouveaux projets apparaîtront ici.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-full bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold">{selectedProject.site_name}</h2>
                    <p className="text-slate-400 text-sm">Code de suivi: <span className="text-brand-primary font-mono">{selectedProject.tracking_code}</span></p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <MoreVertical size={20} className="rotate-45" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Client Info */}
                  <div className="space-y-6">
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Users size={14} /> Client & Contact
                      </h4>
                      <div className="glass p-6 rounded-2xl border-white/5 space-y-4">
                        <div>
                          <p className="text-xs text-slate-500">Nom Complet</p>
                          <p className="font-bold">{selectedProject.full_name}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-slate-500">Email</p>
                            <p className="text-sm font-medium">{selectedProject.email}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">WhatsApp</p>
                            <p className="text-sm font-medium">{selectedProject.whatsapp}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Entreprise</p>
                          <p className="text-sm font-medium">{selectedProject.company || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Localisation</p>
                          <p className="text-sm font-medium">{selectedProject.city}, {selectedProject.country}</p>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Settings size={14} /> Spécifications
                      </h4>
                      <div className="glass p-6 rounded-2xl border-white/5 space-y-4">
                        <div className="flex justify-between">
                          <div>
                            <p className="text-xs text-slate-500">Type de boutique</p>
                            <p className="font-bold">{selectedProject.store_type}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">Plan</p>
                            <p className="font-bold text-brand-primary">{selectedProject.plan}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Domaine souhaité</p>
                          <p className="text-sm font-medium text-brand-accent">{selectedProject.domain || 'Non défini'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Description</p>
                          <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.description}</p>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* Branding & Features */}
                  <div className="space-y-6">
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Palette size={14} /> Branding & Design
                      </h4>
                      <div className="glass p-6 rounded-2xl border-white/5 space-y-4">
                        <div className="flex gap-4">
                          <div className="flex-1">
                            <p className="text-xs text-slate-500 mb-2">Couleurs</p>
                            <div className="flex gap-2">
                              <div className="w-8 h-8 rounded-lg border border-white/10" style={{ backgroundColor: selectedProject.branding?.primaryColor }} title="Primaire" />
                              <div className="w-8 h-8 rounded-lg border border-white/10" style={{ backgroundColor: selectedProject.branding?.secondaryColor }} title="Secondaire" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-slate-500 mb-2">Style Visuel</p>
                            <p className="font-bold">{selectedProject.branding?.visualStyle}</p>
                          </div>
                        </div>
                        {selectedProject.logo_path && (
                          <div>
                            <p className="text-xs text-slate-500 mb-2">Logo Uploadé</p>
                            <img
                              src={`https://api.taswikmanager.com/storage/${selectedProject.logo_path}`}
                              alt="Logo"
                              className="max-h-24 object-contain rounded-xl bg-white/5 p-4 border border-white/10"
                            />
                          </div>
                        )}
                      </div>
                    </section>

                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Layers size={14} /> Fonctionnalités
                      </h4>
                      <div className="glass p-6 rounded-2xl border-white/5">
                        <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                          {selectedProject.features && Object.entries(selectedProject.features)
                            .filter(([_, enabled]) => enabled)
                            .map(([key, _]) => (
                              <div key={key} className="flex items-center gap-2 text-xs text-slate-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                              </div>
                            ))
                          }
                        </div>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <DollarSign size={14} /> Budget & Délais
                      </h4>
                      <div className="glass p-6 rounded-2xl border-white/5 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-500">Budget</p>
                          <p className="font-bold">{selectedProject.budget_range || 'Inclus dans le plan'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Délai estimé</p>
                          <p className="font-bold">{selectedProject.deadline}</p>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-white/5 bg-slate-900/50 backdrop-blur-md flex justify-end gap-4">
                <button
                  onClick={() => deleteProject(selectedProject.id)}
                  className="px-6 py-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all text-sm font-bold"
                >
                  Supprimer
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3 rounded-xl bg-brand-primary text-white hover:bg-brand-primary/90 transition-all text-sm font-bold"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
