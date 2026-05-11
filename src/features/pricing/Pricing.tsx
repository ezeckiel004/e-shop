import { motion } from 'motion/react';
import { Check, Zap, Rocket, Crown, Info } from 'lucide-react';
import { cn } from '../../lib/utils';
import { usePlan } from '../../context/PlanContext';
import { PlanType } from '../../types';

const plans: {
  name: PlanType;
  tagline: string;
  price: string;
  currency: string;
  period: string;
  description: string;
  features: string[];
  highlight: boolean;
  icon: any;
  color: string;
  borderColor: string;
  iconColor: string;
}[] = [
  {
    name: 'STARTER',
    tagline: 'Débutants',
    price: '4000',
    currency: 'DZD',
    period: '/mois',
    description: 'Parfait pour lancer votre première boutique e-commerce avec des outils professionnels.',
    features: [
      'Création de boutique gratuite',
      '500 Commandes / mois (10 DZD/supp)',
      '250 Webhooks / mois (1 DZD/supp)',
      '4 Comptes utilisateur',
      'API Tawssil intégrée',
      'Gestion produits & clients',
      'Détection mauvais clients & doubles',
      'SAV (Échange / Remboursement)',
      'Gestion de stock & Affectation',
      'Comptabilité & Rapports quotidiens',
      'Hébergement & Sécurité inclus',
    ],
    highlight: false,
    icon: Zap,
    color: 'from-blue-500/10 to-cyan-500/10',
    borderColor: 'border-blue-500/20',
    iconColor: 'bg-blue-500/20 text-blue-400'
  },
  {
    name: 'PRO',
    tagline: 'Croissance',
    price: '8000',
    currency: 'DZD',
    period: '/mois',
    description: 'Pour les entreprises en pleine expansion nécessitant plus de puissance et de support.',
    features: [
      'Toutes les fonctionnalités STARTER',
      '1 000 Commandes / mois (2 DZD/supp)',
      '1 000 Webhooks / mois (8 DZD/supp)',
      '8 Comptes utilisateur',
      'Priorité de traitement des commandes',
      'Tableaux de bord avancés',
      'Automatisation renforcée',
      'Performance optimisée',
      'Support prioritaire',
    ],
    highlight: true,
    icon: Rocket,
    color: 'from-brand-primary/20 to-brand-secondary/20',
    borderColor: 'border-brand-primary/30',
    iconColor: 'bg-brand-primary text-white shadow-lg shadow-brand-primary/40'
  },
  {
    name: 'ELITE',
    tagline: 'Scale & Entreprise',
    price: '12000',
    currency: 'DZD',
    period: '/mois',
    description: 'La solution ultime pour les leaders du marché avec des besoins illimités.',
    features: [
      'Toutes les fonctionnalités PRO',
      'Commandes ILLIMITÉES',
      'Webhooks ILLIMITÉS',
      'Comptes utilisateur ILLIMITÉS',
      'Infrastructure haute performance',
      'API avancée & Personnalisations',
      'Gestion multi-équipes / multi-marques',
      'Reporting stratégique complet',
      'Support VIP dédié & Accompagnement',
      'Sécurité renforcée (Priorité absolue)',
    ],
    highlight: false,
    icon: Crown,
    color: 'from-amber-500/10 to-yellow-500/10',
    borderColor: 'border-amber-500/20',
    iconColor: 'bg-amber-500/20 text-amber-400'
  }
];

export default function Pricing() {
  const { setSelectedPlan } = usePlan();

  const handleSelectPlan = (plan: PlanType) => {
    setSelectedPlan(plan);
    document.getElementById('create')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-brand-primary mb-4"
          >
            Tarification Transparente
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold mb-6"
          >
            Des plans pour chaque <br />
            <span className="text-gradient">étape de votre succès</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Choisissez la puissance dont vous avez besoin. Pas de frais cachés, uniquement de la performance brute.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className={cn(
                "relative group glass p-8 rounded-[3rem] border-white/5 transition-all duration-300 flex flex-col h-full",
                plan.highlight ? "bg-white/[0.08] border-brand-primary/30 shadow-2xl shadow-brand-primary/10 lg:scale-105 z-20" : "hover:border-white/10"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg z-30">
                  Le plus populaire
                </div>
              )}

              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className={cn("p-4 rounded-2xl mb-4 transition-transform group-hover:rotate-6", plan.iconColor)}>
                    <plan.icon size={28} />
                  </div>
                  <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{plan.tagline}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1">
                    <span className="text-4xl font-display font-black">{plan.price}</span>
                    <span className="text-sm font-bold text-slate-400">{plan.currency}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">/{plan.period}</p>
                </div>
              </div>

              <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                {plan.description}
              </p>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-3 group/item">
                    <div className="mt-1 w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <Check size={12} className="text-green-400" />
                    </div>
                    <span className="text-sm text-slate-300 group-hover/item:text-slate-100 transition-colors">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <button 
                  onClick={() => handleSelectPlan(plan.name)}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold transition-all relative overflow-hidden group/btn",
                    plan.highlight 
                      ? "bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-xl shadow-brand-primary/20 hover:scale-[1.02]" 
                      : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                  )}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Choisir ce plan
                    <Zap size={16} className={cn("transition-transform group-hover/btn:translate-x-1", plan.highlight ? "fill-white" : "")} />
                  </span>
                </button>
                <p className="text-center text-[10px] text-slate-500 mt-4 font-medium flex items-center justify-center gap-1">
                  <Info size={10} />
                  Annulation possible à tout moment
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note about API Tawssil */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 glass-dark p-6 rounded-3xl border-white/5 text-center"
        >
          <p className="text-sm text-slate-400">
            * Tous nos plans incluent l'intégration native avec <span className="text-brand-primary font-bold">Api Tawssil</span> pour une expérience de livraison optimale.
            Besoin d'un plan personnalisé ? <button className="text-brand-accent hover:underline font-medium">Contactez-nous</button>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
