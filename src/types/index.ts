export type ProjectStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface PersonalInfo {
  fullName: string;
  email: string;
  whatsapp: string;
  company: string;
  country: string;
  city: string;
}

export interface ProjectInfo {
  siteName: string;
  domain: string;
  description: string;
  mainGoal: string;
  targetAudience: string;
  languages: string[];
  targetCountries: string[];
}

export type StoreType = 
  | 'Fashion' 
  | 'Electronics' 
  | 'Beauty' 
  | 'Luxury' 
  | 'Marketplace' 
  | 'Food' 
  | 'Real Estate' 
  | 'Digital Products' 
  | 'Pharmacy' 
  | 'Other';

export interface Features {
  mobileMoney: boolean;
  creditCard: boolean;
  delivery: boolean;
  stockManagement: boolean;
  multiVendor: boolean;
  liveChat: boolean;
  blog: boolean;
  newsletter: boolean;
  promotions: boolean;
  coupons: boolean;
  mobileApp: boolean;
  adminDashboard: boolean;
  notifications: boolean;
  customApi: boolean;
}

export interface BrandingInfo {
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  inspirationImages: string[];
  visualStyle: 'Minimalist' | 'Bold' | 'Futuristic' | 'Classic' | 'Elegant';
  exampleSites: string[];
}

export interface BudgetInfo {
  budgetRange: string;
  deadline: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  premiumOptions: boolean;
}

export type PlanType = 'STARTER' | 'PRO' | 'ELITE' | 'None';

export interface ECommerceProject {
  id: string;
  status: 'Pending' | 'Reviewing' | 'In Progress' | 'Completed';
  createdAt: string;
  plan: PlanType;
  personal: PersonalInfo;
  project: ProjectInfo;
  storeType: StoreType;
  features: Features;
  branding: BrandingInfo;
  budget: BudgetInfo;
}
