import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  MapPin, 
  Briefcase, 
  Settings, 
  Layers, 
  DollarSign, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Upload,
  Palette,
  Eye
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { ECommerceProject, ProjectStep, StoreType } from '../../types';
import { toast } from 'sonner';

const steps = [
  { id: 1, title: 'Personnel', icon: User },
  { id: 2, title: 'Projet', icon: MapPin },
  { id: 3, title: 'E-Shop', icon: ShoppingBagIcon },
  { id: 4, title: 'Fonctions', icon: Settings },
  { id: 5, title: 'Branding', icon: Palette },
  { id: 6, title: 'Budget', icon: DollarSign },
  { id: 7, title: 'Résumé', icon: Eye },
];

function ShoppingBagIcon(props: any) {
  return <Briefcase {...props} />;
}

const INITIAL_DATA: Partial<ECommerceProject> = {
  personal: { fullName: '', email: '', whatsapp: '', company: '', country: '', city: '' },
  project: { siteName: '', domain: '', description: '', mainGoal: '', targetAudience: '', languages: [], targetCountries: [] },
  storeType: 'Fashion',
  features: {
    mobileMoney: true, creditCard: true, delivery: true, stockManagement: false,
    multiVendor: false, liveChat: false, blog: false, newsletter: false,
    promotions: true, coupons: false, mobileApp: false, adminDashboard: true,
    notifications: false, customApi: false
  },
  branding: { primaryColor: '#6366f1', secondaryColor: '#a855f7', inspirationImages: [], visualStyle: 'Minimalist', exampleSites: [] },
  budget: { budgetRange: '3000€ - 5000€', deadline: '1 mois', priority: 'Medium', premiumOptions: false }
};

export default function MultiStepForm() {
  const [step, setStep] = useState<ProjectStep>(1);
  const [formData, setFormData] = useState<Partial<ECommerceProject>>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('ecommerce-project-form');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ecommerce-project-form', JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (key: keyof ECommerceProject, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 7) as ProjectStep);
  const prevStep = () => setStep(s => Math.max(s - 1, 1) as ProjectStep);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsSubmitting(false);
    toast.success('Votre demande a été envoyée avec succès !');
    localStorage.removeItem('ecommerce-project-form');
    setFormData(INITIAL_DATA);
    setStep(1);
    
    // In a real app, we would send this to a backend
    const projects = JSON.parse(localStorage.getItem('agency-projects') || '[]');
    const newProject = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'Pending'
    };
    localStorage.setItem('agency-projects', JSON.stringify([...projects, newProject]));
  };

  return (
    <section id="create" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-primary/5 blur-3xl rounded-full" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold mb-4">Lancez votre <span className="text-brand-primary">projet</span></h2>
          <p className="text-slate-400">Remplissez ce formulaire détaillé pour obtenir une proposition sur mesure.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 flex justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 left-0 h-[2px] bg-brand-primary -translate-y-1/2 transition-all duration-500" 
            style={{ width: `${((step - 1) / 6) * 100}%` }}
          />
          {steps.map((s) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <button
                onClick={() => s.id < step && setStep(s.id as ProjectStep)}
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  step === s.id ? "bg-brand-primary border-brand-primary shadow-lg shadow-brand-primary/20 scale-110" : 
                  step > s.id ? "bg-brand-primary/20 border-brand-primary text-brand-primary" : "bg-slate-900 border-white/10 text-slate-500"
                )}
              >
                <s.icon size={20} />
              </button>
              <span className={cn(
                "mt-2 text-[10px] font-bold uppercase tracking-widest transition-colors hidden md:block",
                step === s.id ? "text-brand-primary" : "text-slate-500"
              )}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="glass-dark p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && <Step1 data={formData.personal!} update={(val) => updateFormData('personal', val)} />}
              {step === 2 && <Step2 data={formData.project!} update={(val) => updateFormData('project', val)} />}
              {step === 3 && <Step3 type={formData.storeType!} update={(val) => updateFormData('storeType', val)} />}
              {step === 4 && <Step4 features={formData.features!} update={(val) => updateFormData('features', val)} />}
              {step === 5 && <Step5 branding={formData.branding!} update={(val) => updateFormData('branding', val)} />}
              {step === 6 && <Step6 budget={formData.budget!} update={(val) => updateFormData('budget', val)} />}
              {step === 7 && <Summary data={formData as ECommerceProject} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/5">
            <button
              onClick={prevStep}
              disabled={step === 1 || isSubmitting}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors disabled:opacity-0"
            >
              <ChevronLeft size={20} />
              Précédent
            </button>
            
            {step < 7 ? (
              <button
                onClick={nextStep}
                className="btn-primary group"
              >
                <span className="flex items-center gap-2">
                  Suivant
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Envoi en cours...
                  </div>
                ) : "Confirmer mon projet"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Visual Steps Components
function Step1({ data, update }: { data: any, update: (val: any) => void }) {
  const handleChange = (e: any) => update({ ...data, [e.target.name]: e.target.value });
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-display font-bold">Informations Personnelles</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Nom Complet</label>
          <input name="fullName" value={data.fullName} onChange={handleChange} className="input-field" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Email Professionnel</label>
          <input name="email" value={data.email} onChange={handleChange} className="input-field" placeholder="john@company.com" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">WhatsApp / Téléphone</label>
          <input name="whatsapp" value={data.whatsapp} onChange={handleChange} className="input-field" placeholder="+33 6 00 00 00 00" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Entreprise (Optionnel)</label>
          <input name="company" value={data.company} onChange={handleChange} className="input-field" placeholder="Nom de votre société" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Pays</label>
          <input name="country" value={data.country} onChange={handleChange} className="input-field" placeholder="France" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Ville</label>
          <input name="city" value={data.city} onChange={handleChange} className="input-field" placeholder="Paris" />
        </div>
      </div>
    </div>
  );
}

function Step2({ data, update }: { data: any, update: (val: any) => void }) {
  const handleChange = (e: any) => update({ ...data, [e.target.name]: e.target.value });
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-display font-bold">Détails du Projet</h3>
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Nom du site</label>
            <input name="siteName" value={data.siteName} onChange={handleChange} className="input-field" placeholder="Ex: Ma Super Boutique" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Domaine souhaité</label>
            <input name="domain" value={data.domain} onChange={handleChange} className="input-field" placeholder="Ex: maboutique.com" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Description détaillée</label>
          <textarea 
            name="description" 
            value={data.description} 
            onChange={handleChange} 
            className="input-field h-32 resize-none" 
            placeholder="Décrivez votre vision, vos besoins spécifiques..."
          />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Objectif principal</label>
            <select name="mainGoal" value={data.mainGoal} onChange={handleChange} className="input-field bg-slate-900 border-white/10">
              <option value="">Sélectionner</option>
              <option value="Vendre des produits physiques">Vendre des produits physiques</option>
              <option value="Vendre des services">Vendre des services</option>
              <option value="Vendre des produits digitaux">Vendre des produits digitaux</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Public cible</label>
            <input name="targetAudience" value={data.targetAudience} onChange={handleChange} className="input-field" placeholder="Ex: Professionnels, Jeunes de 18-25 ans..." />
          </div>
        </div>
      </div>
    </div>
  );
}

function Step3({ type, update }: { type: StoreType, update: (val: StoreType) => void }) {
  const storeTypes: { id: StoreType, title: string, img: string }[] = [
    { id: 'Fashion', title: 'Mode', img: '👕' },
    { id: 'Electronics', title: 'Électronique', img: '💻' },
    { id: 'Beauty', title: 'Beauté', img: '💄' },
    { id: 'Luxury', title: 'Luxe', img: '💎' },
    { id: 'Marketplace', title: 'Marketplace', img: '🛒' },
    { id: 'Food', title: 'Alimentation', img: '🍎' },
    { id: 'Real Estate', title: 'Immobilier', img: '🏠' },
    { id: 'Digital Products', title: 'Produits digitaux', img: '⚡' },
    { id: 'Pharmacy', title: 'Pharmacie', img: '💊' },
    { id: 'Other', title: 'Autre', img: '🌟' },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-display font-bold">Type de boutique</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {storeTypes.map((st) => (
          <button
            key={st.id}
            onClick={() => update(st.id)}
            className={cn(
              "flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300 gap-4",
              type === st.id ? "bg-brand-primary/20 border-brand-primary scale-105" : "bg-white/5 border-white/5 hover:bg-white/10"
            )}
          >
            <span className="text-4xl">{st.img}</span>
            <span className="text-xs font-bold uppercase tracking-wider">{st.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step4({ features, update }: { features: any, update: (val: any) => void }) {
  const featureList = [
    { id: 'mobileMoney', label: 'Mobile Money' },
    { id: 'creditCard', label: 'Carte Bancaire' },
    { id: 'delivery', label: 'Livraison Intégrée' },
    { id: 'stockManagement', label: 'Gestion Stocks' },
    { id: 'multiVendor', label: 'Multi-Vendeurs' },
    { id: 'liveChat', label: 'Chat en Direct' },
    { id: 'blog', label: 'Blog / Articles' },
    { id: 'newsletter', label: 'Newsletter' },
    { id: 'promotions', label: 'Promotions' },
    { id: 'coupons', label: 'Système de Coupons' },
    { id: 'mobileApp', label: 'Application Mobile' },
    { id: 'adminDashboard', label: 'Tableau de Bord Admin' },
    { id: 'notifications', label: 'Notifications Push' },
    { id: 'customApi', label: 'API Personnalisée' }
  ];

  const toggleFeature = (id: string) => {
    update({ ...features, [id]: !features[id] });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-display font-bold">Fonctionnalités souhaitées</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureList.map((f) => (
          <button
            key={f.id}
            onClick={() => toggleFeature(f.id)}
            className={cn(
              "flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-left",
              features[f.id] ? "bg-brand-primary/20 border-brand-primary" : "bg-white/5 border-white/5 hover:bg-white/10"
            )}
          >
            <div className={cn(
              "w-6 h-6 rounded-md border flex items-center justify-center transition-colors",
              features[f.id] ? "bg-brand-primary border-brand-primary" : "border-white/20"
            )}>
              {features[f.id] && <CheckCircle2 size={16} className="text-white" />}
            </div>
            <span className="text-sm font-medium">{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step5({ branding, update }: { branding: any, update: (val: any) => void }) {
  const visualStyles = ['Minimalist', 'Bold', 'Futuristic', 'Classic', 'Elegant'];
  
  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-display font-bold">Branding & Style</h3>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Upload size={16} /> Logo de la marque
            </label>
            <div className="h-40 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
              <p className="text-slate-500 group-hover:text-slate-300 transition-colors">Déposez votre logo ici</p>
              <span className="text-xs text-slate-600 mt-2">Format PNG, SVG ou AI</span>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-400">Couleurs de la marque</label>
            <div className="flex gap-6">
              <div className="space-y-2 flex-1">
                <input 
                  type="color" 
                  value={branding.primaryColor} 
                  onChange={(e) => update({...branding, primaryColor: e.target.value})}
                  className="w-full h-12 rounded-xl bg-transparent border-none cursor-pointer" 
                />
                <p className="text-[10px] text-center font-bold text-slate-500">PRINCIPALE</p>
              </div>
              <div className="space-y-2 flex-1">
                <input 
                  type="color" 
                  value={branding.secondaryColor} 
                  onChange={(e) => update({...branding, secondaryColor: e.target.value})}
                  className="w-full h-12 rounded-xl bg-transparent border-none cursor-pointer" 
                />
                <p className="text-[10px] text-center font-bold text-slate-500">SECONDAIRE</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-400">Style Visuel souhaité</label>
            <div className="space-y-3">
              {visualStyles.map(style => (
                <button
                  key={style}
                  onClick={() => update({...branding, visualStyle: style})}
                  className={cn(
                    "w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-300",
                    branding.visualStyle === style ? "bg-brand-primary/20 border-brand-primary" : "bg-white/5 border-white/5 hover:bg-white/10"
                  )}
                >
                  <span className="font-medium">{style}</span>
                  {branding.visualStyle === style && <CheckCircle2 size={18} className="text-brand-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step6({ budget, update }: { budget: any, update: (val: any) => void }) {
  const budgets = ['1500€ - 3000€', '3000€ - 5000€', '5000€ - 10000€', '10000€+'];
  const deadlines = ['2 semaines', '1 mois', '2-3 mois', 'A définir'];

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-display font-bold">Budget & Délais</h3>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-400">Budget estimé</label>
          <div className="grid grid-cols-2 gap-3">
            {budgets.map(b => (
              <button
                key={b}
                onClick={() => update({...budget, budgetRange: b})}
                className={cn(
                  "p-4 rounded-xl border text-xs font-bold transition-all",
                  budget.budgetRange === b ? "bg-brand-primary border-brand-primary" : "bg-white/5 border-white/5"
                )}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-400">Délai souhaité</label>
          <div className="grid grid-cols-2 gap-3">
            {deadlines.map(d => (
              <button
                key={d}
                onClick={() => update({...budget, deadline: d})}
                className={cn(
                  "p-4 rounded-xl border text-xs font-bold transition-all",
                  budget.deadline === d ? "bg-brand-primary border-brand-primary" : "bg-white/5 border-white/5"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Summary({ data }: { data: ECommerceProject }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
          <CheckCircle2 size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold">Vérifiez vos informations</h3>
          <p className="text-slate-400">Voici un résumé de votre projet avant l'envoi.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl border-white/5">
          <h4 className="text-brand-primary text-xs font-bold uppercase tracking-wider mb-4">Contact</h4>
          <p className="font-bold">{data.personal.fullName}</p>
          <p className="text-sm text-slate-400">{data.personal.email}</p>
          <p className="text-sm text-slate-400">{data.personal.whatsapp}</p>
          <p className="text-sm text-slate-400 mt-2">{data.personal.city}, {data.personal.country}</p>
        </div>
        <div className="glass p-6 rounded-2xl border-white/5">
          <h4 className="text-brand-primary text-xs font-bold uppercase tracking-wider mb-4">Projet</h4>
          <p className="font-bold">{data.project.siteName}</p>
          <p className="text-sm text-brand-accent">{data.project.domain}</p>
          <p className="text-xs text-slate-500 mt-2 line-clamp-2">{data.project.description}</p>
          <div className="inline-block mt-3 px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold">
            TYPE: {data.storeType}
          </div>
        </div>
        <div className="glass p-6 rounded-2xl border-white/5 md:col-span-2">
          <h4 className="text-brand-primary text-xs font-bold uppercase tracking-wider mb-4">Planification</h4>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="text-xs text-slate-500">Budget</p>
              <p className="font-bold">{data.budget.budgetRange}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Délai</p>
              <p className="font-bold">{data.budget.deadline}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Style</p>
              <p className="font-bold">{data.branding.visualStyle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
