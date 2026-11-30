export type SectionId =
  | 'inicio'
  | 'nosotros'
  | 'servicios'
  | 'campanas'
  | 'promociones'
  | 'trabaja-con-nosotros'
  | 'contacto';

export interface AboutBlock {
  id: string;
  title: string;
  description: string;
  iconName: 'Building2' | 'Sparkles' | 'ShieldCheck' | 'Headphones';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  visualTag: string;
  highlights: string[];
  iconName:
    | 'TrendingUp'
    | 'Headphones'
    | 'LifeBuoy'
    | 'UserCheck'
    | 'Megaphone'
    | 'PhoneCall';
}

export interface CampaignItem {
  id: string;
  brandName: string;
  badge: string;
  isFeatured: boolean;
  theme: 'claro' | 'corporate';
  tagline: string;
  description: string;
  disclaimer: string;
  serviceCategories: string[];
  statusNote: string;
  imageUrl?: string;
  imageAlt?: string;
}

export type PromotionCategory =
  | 'Internet Hogar'
  | 'Planes Móviles'
  | 'Servicios Adicionales';

export interface ClaroPromotion {
  id: string;
  category: PromotionCategory;
  name: string;
  badge: string;
  description: string;
  priceLabel: string;
  priceNote: string;
  features: string[];
  visualTag: string;
  imageUrl?: string;
  imageAlt?: string;
  isFeatured?: boolean;
  requirements?: string[];
  activationSteps?: string[];
}

export interface JobOpportunity {
  id: string;
  title: string;
  area: string;
  summary: string;
}

export type AssistantRole = 'ventas' | 'soporte';

export interface AssistantDefinition {
  role: AssistantRole;
  title: string;
  subtitle: string;
  description: string;
  welcomeMessage: string;
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export interface AzureConfigState {
  projectEndpoint: string;
  ventasAgentId: string;
  soporteAgentId: string;
  speechRegion: string;
  aiEnabled: boolean;
  voiceEnabled: boolean;
  isEndpointConfigured: boolean;
  isVentasAgentConfigured: boolean;
  isSoporteAgentConfigured: boolean;
  isSpeechRegionConfigured: boolean;
  missingVariables: string[];
}
