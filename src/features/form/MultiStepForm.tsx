import { useState, useEffect, useMemo } from 'react';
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
  Eye,
  Rocket
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { ECommerceProject, ProjectStep, StoreType, PlanType } from '../../types';
import { toast } from 'sonner';
import { usePlan } from '../../context/PlanContext';
import api from '../../lib/api';

function ShoppingBagIcon(props: any) {
  return <Briefcase {...props} />;
}

const ALGERIAN_WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
  "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - El M'Ghair", "50 - El Meniaa",
  "51 - Ouled Djellal", "52 - Bordj Badji Mokhtar", "53 - Béni Abbès", "54 - Timimoun", "55 - Touggourt",
  "56 - Djanet", "57 - In Salah", "58 - In Guezzam"
];

const INITIAL_DATA: Partial<ECommerceProject> = {
  plan: 'None',
  personal: { fullName: '', email: '', whatsapp: '+213 ', company: '', country: 'Algérie', city: '' },
  project: { siteName: '', domain: '', description: '', mainGoal: '', targetAudience: '', languages: [], targetCountries: ['Algérie'] },
  storeType: 'Fashion',
  features: {
    mobileMoney: true, creditCard: true, delivery: true, stockManagement: false,
    multiVendor: false, liveChat: false, blog: false, newsletter: false,
    promotions: true, coupons: false, mobileApp: false, adminDashboard: true,
    notifications: false, customApi: false
  },
  branding: { primaryColor: '#f15a24', secondaryColor: '#223e4e', inspirationImages: [], visualStyle: 'Minimalist', exampleSites: [] },
  budget: { budgetRange: '200.000 DA - 500.000 DA', deadline: '1 mois', priority: 'Medium', premiumOptions: false }
};

export default function MultiStepForm() {
  const { selectedPlan, setSelectedPlan } = usePlan();
  const [stepIndex, setStepIndex] = useState(0); // Using index for dynamic steps
  const [formData, setFormData] = useState<Partial<ECommerceProject>>(INITIAL_DATA);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync with context plan
  useEffect(() => {
    if (selectedPlan !== 'None') {
      setFormData(prev => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('ecommerce-project-form');
    if (saved) {
      const parsed = JSON.parse(saved);
      setFormData(parsed);
      if (parsed.plan && parsed.plan !== 'None') {
        setSelectedPlan(parsed.plan);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ecommerce-project-form', JSON.stringify(formData));
  }, [formData]);

  const allPossibleSteps = [
    { id: 'personal', title: 'Personnel', icon: User, skip: false },
    { id: 'project', title: 'Projet', icon: MapPin, skip: false },
    { id: 'store', title: 'E-Shop', icon: Briefcase, skip: false },
    { id: 'features', title: 'Fonctions', icon: Settings, skip: formData.plan !== 'None' },
    { id: 'branding', title: 'Branding', icon: Palette, skip: false },
    { id: 'budget', title: formData.plan !== 'None' ? 'Délais' : 'Budget', icon: DollarSign, skip: false },
    { id: 'summary', title: 'Résumé', icon: Eye, skip: false },
  ];

  const activeSteps = useMemo(() => allPossibleSteps.filter(s => !s.skip), [formData.plan]);

  const updateFormData = (key: keyof ECommerceProject, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStepIndex(s => Math.min(s + 1, activeSteps.length - 1));
  const prevStep = () => setStepIndex(s => Math.max(s - 1, 0));

  const currentStep = activeSteps[stepIndex];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const data = new FormData();
      
      // Append all nested data as JSON strings or flat keys
      data.append('personal[fullName]', formData.personal?.fullName || '');
      data.append('personal[email]', formData.personal?.email || '');
      data.append('personal[whatsapp]', formData.personal?.whatsapp || '');
      data.append('personal[company]', formData.personal?.company || '');
      data.append('personal[country]', formData.personal?.country || 'Algérie');
      data.append('personal[city]', formData.personal?.city || '');
      
      data.append('project[siteName]', formData.project?.siteName || '');
      data.append('project[domain]', formData.project?.domain || '');
      data.append('project[description]', formData.project?.description || '');
      data.append('project[mainGoal]', formData.project?.mainGoal || '');
      data.append('project[targetAudience]', formData.project?.targetAudience || '');
      
      data.append('storeType', formData.storeType || 'Fashion');
      data.append('plan', formData.plan || 'None');
      data.append('features', JSON.stringify(formData.features || {}));
      data.append('branding', JSON.stringify(formData.branding || {}));
      
      data.append('budget[budgetRange]', formData.plan === 'None' ? (formData.budget?.budgetRange || '') : 'Inclus dans le plan');
      data.append('budget[deadline]', formData.budget?.deadline || '');
      
      if (logoFile) {
        data.append('logo', logoFile);
      }

      const response = await api.post('/projects', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Votre demande a été envoyée avec succès !');
      const trackingCode = response.data.tracking_code;
      toast.info(`Votre code de suivi est : ${trackingCode}. Notez-le bien !`, { duration: 10000 });
      
      localStorage.removeItem('ecommerce-project-form');
      setSelectedPlan('None');
      setFormData(INITIAL_DATA);
      setLogoFile(null);
      setStepIndex(0);
    } catch (error: any) {
      toast.error('Une erreur est survenue lors de l\'envoi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="create" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-primary/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          {formData.plan !== 'None' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold text-sm mb-6"
            >
              <Rocket size={16} />
              Plan sélectionné : {formData.plan}
              <button
                onClick={() => {
                  setSelectedPlan('None');
                  setFormData(prev => ({ ...prev, plan: 'None' }));
                }}
                className="ml-2 text-xs underline opacity-60 hover:opacity-100"
              >
                Changer
              </button>
            </motion.div>
          )}
          <h2 className="font-display text-4xl font-bold mb-4">
            {formData.plan !== 'None' ? 'Finalisez votre projet' : 'Lancez votre projet'}
          </h2>
          <p className="text-slate-400">
            {formData.plan !== 'None' ? 'Quelques informations complémentaires et nous y sommes.' : 'Remplissez ce formulaire détaillé pour obtenir une proposition sur mesure.'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 flex justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-brand-primary -translate-y-1/2 transition-all duration-500"
            style={{ width: `${(stepIndex / (activeSteps.length - 1)) * 100}%` }}
          />
          {activeSteps.map((s, idx) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <button
                onClick={() => idx < stepIndex && setStepIndex(idx)}
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  stepIndex === idx ? "bg-brand-primary border-brand-primary shadow-lg shadow-brand-primary/20 scale-110" :
                    stepIndex > idx ? "bg-brand-primary/20 border-brand-primary text-brand-primary" : "bg-slate-900 border-white/10 text-slate-500"
                )}
              >
                <s.icon size={20} />
              </button>
              <span className={cn(
                "mt-2 text-[10px] font-bold uppercase tracking-widest transition-colors hidden md:block",
                stepIndex === idx ? "text-brand-primary" : "text-slate-500"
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
              key={currentStep.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep.id === 'personal' && <Step1 data={formData.personal!} update={(val) => updateFormData('personal', val)} />}
              {currentStep.id === 'project' && <Step2 data={formData.project!} update={(val) => updateFormData('project', val)} />}
              {currentStep.id === 'store' && <Step3 type={formData.storeType!} update={(val) => updateFormData('storeType', val)} />}
              {currentStep.id === 'features' && <Step4 features={formData.features!} update={(val) => updateFormData('features', val)} />}
              {currentStep.id === 'branding' && <Step5 branding={formData.branding} update={(v) => updateFormData('branding', v)} logoFile={logoFile} setLogoFile={setLogoFile} isExpress={formData.plan !== 'None'} />}
              {currentStep.id === 'budget' && <Step6 budget={formData.budget!} update={(val) => updateFormData('budget', val)} plan={formData.plan!} />}
              {currentStep.id === 'summary' && <Summary data={formData as ECommerceProject} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/5">
            <button
              onClick={prevStep}
              disabled={stepIndex === 0 || isSubmitting}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors disabled:opacity-0"
            >
              <ChevronLeft size={20} />
              Précédent
            </button>

            {stepIndex < activeSteps.length - 1 ? (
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
          <input name="fullName" value={data.fullName} onChange={handleChange} className="input-field" placeholder="Ex: Ahmed Benali" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Email Professionnel</label>
          <input name="email" value={data.email} onChange={handleChange} className="input-field" placeholder="contact@votre-entreprise.dz" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">WhatsApp / Téléphone</label>
          <div className="relative">
            <input 
              name="whatsapp" 
              value={data.whatsapp} 
              onChange={(e) => {
                let val = e.target.value;
                if (!val.startsWith('+213 ')) {
                  val = '+213 ' + val.replace(/^\+213\s?/, '');
                }
                update({ ...data, whatsapp: val });
              }} 
              className="input-field" 
              placeholder="+213 5XX XX XX XX" 
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Entreprise (Optionnel)</label>
          <input name="company" value={data.company} onChange={handleChange} className="input-field" placeholder="Nom de votre société" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Pays</label>
          <input name="country" value={data.country} readOnly className="input-field bg-slate-900/50 cursor-not-allowed opacity-70" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Wilaya (Ville)</label>
          <select name="city" value={data.city} onChange={handleChange} className="input-field bg-slate-900 border-white/10">
            <option value="">Sélectionner une Wilaya</option>
            {ALGERIAN_WILAYAS.map(wilaya => (
              <option key={wilaya} value={wilaya}>{wilaya}</option>
            ))}
          </select>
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
    { id: 'mobileMoney', label: 'Baridimob / Wimpay' },
    { id: 'creditCard', label: 'Carte CIB / Edahabia' },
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

function Step5({ branding, update, logoFile, setLogoFile, isExpress }: { branding: any, update: (val: any) => void, logoFile: File | null, setLogoFile: (f: File | null) => void, isExpress?: boolean }) {
  const visualStyles = ['Minimalist', 'Bold', 'Futuristic', 'Classic', 'Elegant'];
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (logoFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(logoFile);
    } else {
      setPreview(null);
    }
  }, [logoFile]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-display font-bold">Branding & Style</h3>
        {isExpress && <span className="text-[10px] font-bold text-brand-primary border border-brand-primary/20 px-2 py-0.5 rounded-full uppercase tracking-widest">Mode Express</span>}
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Upload size={16} /> Logo de la marque
            </label>
            <input 
              type="file" 
              id="logo-upload" 
              className="hidden" 
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
            />
            <label 
              htmlFor="logo-upload"
              className="h-40 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group relative overflow-hidden"
            >
              {preview ? (
                <img src={preview} alt="Logo preview" className="h-full w-full object-contain p-4" />
              ) : (
                <>
                  <p className="text-slate-500 group-hover:text-slate-300 transition-colors text-center px-4">Déposez votre logo ici ou cliquez pour uploader</p>
                  <span className="text-xs text-slate-600 mt-2">Format PNG, SVG ou AI</span>
                </>
              )}
            </label>
          </div>

          {!isExpress && (
            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-400">Couleurs de la marque</label>
              <div className="flex gap-6">
                <div className="space-y-2 flex-1">
                  <input
                    type="color"
                    value={branding.primaryColor}
                    onChange={(e) => update({ ...branding, primaryColor: e.target.value })}
                    className="w-full h-12 rounded-xl bg-transparent border-none cursor-pointer"
                  />
                  <p className="text-[10px] text-center font-bold text-slate-500 uppercase">Principal</p>
                </div>
                <div className="space-y-2 flex-1">
                  <input
                    type="color"
                    value={branding.secondaryColor}
                    onChange={(e) => update({ ...branding, secondaryColor: e.target.value })}
                    className="w-full h-12 rounded-xl bg-transparent border-none cursor-pointer"
                  />
                  <p className="text-[10px] text-center font-bold text-slate-500 uppercase">Secondaire</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-400">Style Visuel souhaité</label>
            <div className="grid grid-cols-1 gap-3">
              {visualStyles.map(style => (
                <button
                  key={style}
                  onClick={() => update({ ...branding, visualStyle: style })}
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

function Step6({ budget, update, plan }: { budget: any, update: (val: any) => void, plan: string }) {
  const budgets = ['100.000 DA - 200.000 DA', '200.000 DA - 500.000 DA', '500.000 DA - 1.000.000 DA', '1.000.000 DA+'];
  const deadlines = ['2 semaines', '1 mois', '2-3 mois', 'A définir'];

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-display font-bold">
        {plan !== 'None' ? 'Planification' : 'Budget & Délais'}
      </h3>
      <div className={cn("grid gap-8", plan !== 'None' ? "grid-cols-1" : "md:grid-cols-2")}>
        {plan === 'None' && (
          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-400">Budget estimé</label>
            <div className="grid grid-cols-2 gap-3">
              {budgets.map(b => (
                <button
                  key={b}
                  onClick={() => update({ ...budget, budgetRange: b })}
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
        )}

        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-400">Délai souhaité</label>
          <div className={cn("grid gap-3", plan !== 'None' ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2")}>
            {deadlines.map(d => (
              <button
                key={d}
                onClick={() => update({ ...budget, deadline: d })}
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
          <p className="text-[10px] font-black text-brand-primary mt-1">PLAN: {data.plan}</p>
          <p className="text-xs text-slate-500 mt-2 line-clamp-2">{data.project.description}</p>
          <div className="inline-block mt-3 px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold">
            TYPE: {data.storeType}
          </div>
        </div>
        <div className="glass p-6 rounded-2xl border-white/5 md:col-span-2">
          <h4 className="text-brand-primary text-xs font-bold uppercase tracking-wider mb-4">Planification</h4>
          <div className="flex flex-wrap gap-8">
            {data.plan === 'None' ? (
              <>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-tighter">Budget</p>
                  <p className="font-bold">{data.budget.budgetRange}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-tighter">Délai</p>
                  <p className="font-bold">{data.budget.deadline}</p>
                </div>
              </>
            ) : (
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-tighter">Conditions</p>
                <p className="font-bold">Inclus dans le plan {data.plan}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-tighter">Style</p>
              <p className="font-bold">{data.branding.visualStyle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
