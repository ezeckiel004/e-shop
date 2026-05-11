import { motion } from 'motion/react';
import { 
  Palette, 
  Zap, 
  Smartphone, 
  Search, 
  CreditCard, 
  ShieldCheck 
} from 'lucide-react';

const advantages = [
  {
    title: "Design sur mesure",
    desc: "Une identité visuelle unique qui reflète parfaitement les valeurs de votre marque et séduit vos clients.",
    icon: Palette,
    color: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-rose-400"
  },
  {
    title: "Livraison rapide",
    desc: "Un processus de développement agile pour mettre votre boutique en ligne dans les meilleurs délais.",
    icon: Zap,
    color: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400"
  },
  {
    title: "Mobile First",
    desc: "Une expérience fluide et optimisée sur tous les écrans pour ne rater aucune vente nomade.",
    icon: Smartphone,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400"
  },
  {
    title: "SEO Optimisé",
    desc: "Structure technique pensée pour les moteurs de recherche garantissant une visibilité maximale.",
    icon: Search,
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400"
  },
  {
    title: "Paiements sécurisés",
    desc: "Intégration multi-canal (Stripe, PayPal, Mobile Money) pour des transactions fluides et sûres.",
    icon: CreditCard,
    color: "from-brand-primary/20 to-violet-500/20",
    iconColor: "text-white"
  },
  {
    title: "Dashboard Admin",
    desc: "Contrôlez vos ventes, vos stocks et vos clients avec une interface de gestion puissante et intuitive.",
    icon: ShieldCheck,
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400"
  }
];

export default function Advantages() {
  return (
    <section id="advantages" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-4"
          >
            Pourquoi nous <span className="text-brand-primary">faire confiance ?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Nous ne créons pas seulement des sites, nous forgeons des outils de croissance robustes et élégants.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl group border-white/5 hover:border-brand-primary/20 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${adv.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <adv.icon className={adv.iconColor} size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">{adv.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {adv.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
