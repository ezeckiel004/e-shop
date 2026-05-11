import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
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
  ChevronRight,
  TrendingUp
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

const data = [
  { name: 'Lun', leads: 4000 },
  { name: 'Mar', leads: 3000 },
  { name: 'Mer', leads: 2000 },
  { name: 'Jeu', leads: 2780 },
  { name: 'Ven', leads: 1890 },
  { name: 'Sam', leads: 2390 },
  { name: 'Dim', leads: 3490 },
];

export default function AdminDashboard() {
  const [projects, setProjects] = useState<ECommerceProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Simulate loading data from localStorage
    const saved = JSON.parse(localStorage.getItem('agency-projects') || '[]');
    setProjects(saved);
    setLoading(false);
  }, []);

  const stats = [
    { label: 'Demandes Totales', value: projects.length, trend: '+12.5%', icon: BarChart3, color: 'text-blue-400' },
    { label: 'En Révision', value: projects.filter(p => p.status === 'Pending').length, trend: '-2.4%', icon: Clock, color: 'text-amber-400' },
    { label: 'Clients Actifs', value: projects.filter(p => p.status === 'In Progress').length, trend: '+5.2%', icon: Users, color: 'text-brand-primary' },
    { label: 'Livrées', value: projects.filter(p => p.status === 'Completed').length, trend: '+18%', icon: CheckCircle, color: 'text-green-400' },
  ];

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
            <button className="btn-primary py-2 px-6 text-sm">
              Actualiser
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
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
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
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold group-hover:text-brand-secondary transition-colors">Nouveau prospect: Boutique Mode UX</p>
                    <p className="text-xs text-slate-500">Il y a {i * 2} heures • Step 7 Completed</p>
                  </div>
                </div>
              ))}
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
                  <input className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-sm outline-none" placeholder="Rechercher un projet..." />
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
                  {projects.length > 0 ? projects.map((p) => (
                    <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                      <td className="py-6 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center font-bold text-brand-primary">
                            {p.personal.fullName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{p.personal.fullName}</p>
                            <p className="text-xs text-slate-500">{p.personal.company}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 px-4">
                        <p className="text-sm font-medium">{p.project.siteName}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">{p.project.domain}</p>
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
                      <td className="py-6 px-4 text-sm">{p.storeType}</td>
                      <td className="py-6 px-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                          p.status === 'Pending' ? "bg-amber-500/10 text-amber-500" :
                            p.status === 'In Progress' ? "bg-blue-500/10 text-blue-500" : "bg-green-500/10 text-green-500"
                        )}>
                          {p.status}
                        </span>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all">
                            <Mail size={16} />
                          </button>
                          <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all">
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
    </div>
  );
}
