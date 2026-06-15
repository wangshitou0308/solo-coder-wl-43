export type UserRole = 'resident' | 'craftsman' | 'admin';

export interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  role: UserRole;
  address?: string;
  community?: string;
}

export type ServiceCategory = 'repair' | 'custom' | 'remake' | 'home';

export interface ServiceType {
  id: string;
  name: string;
  category: ServiceCategory;
  icon: string;
}

export interface ServiceItem {
  id: string;
  craftsmanId: string;
  name: string;
  category: ServiceCategory;
  description: string;
  price: number;
  duration: number;
  image?: string;
}

export interface Craftsman extends User {
  specialty: ServiceCategory[];
  serviceArea: string[];
  bio: string;
  rating: number;
  reviewCount: number;
  orderCount: number;
  portfolio: PortfolioItem[];
  services: ServiceItem[];
  online: boolean;
  avgResponseTime: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  isShowcase: boolean;
}

export type DeliveryMethod = 'pickup' | 'self' | 'transfer';

export type OrderStatus = 'pending' | 'accepted' | 'repairing' | 'checking' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  residentId: string;
  craftsmanId: string;
  serviceItemId: string;
  serviceName: string;
  category: ServiceCategory;
  description: string;
  clothesImages: string[];
  price: number;
  deliveryMethod: DeliveryMethod;
  address?: string;
  status: OrderStatus;
  createdAt: string;
  acceptedAt?: string;
  completedAt?: string;
  messages: Message[];
  rating?: number;
  review?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image';
}

export interface RemakeDemand {
  id: string;
  residentId: string;
  residentName: string;
  title: string;
  description: string;
  clothesImages: string[];
  budget: number;
  createdAt: string;
  status: 'open' | 'quoted' | 'accepted' | 'completed';
  quotes: RemakeQuote[];
  acceptedQuoteId?: string;
  beforeImage?: string;
  afterImage?: string;
  isShowcase: boolean;
}

export interface RemakeQuote {
  id: string;
  demandId: string;
  craftsmanId: string;
  craftsmanName: string;
  craftsmanAvatar: string;
  price: number;
  duration: number;
  description: string;
  createdAt: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  lastRestock: string;
}

export interface Tool {
  id: string;
  name: string;
  brand: string;
  purchaseDate: string;
  maintenanceCycle: number;
  lastMaintenance: string;
  status: 'normal' | 'maintenance' | 'broken';
}

export interface DashboardData {
  todayOrders: number;
  serviceDistribution: { category: ServiceCategory; count: number }[];
  communityDistribution: { community: string; count: number }[];
  onlineCraftsmen: number;
  avgResponseTime: number;
}

export interface CraftsmanDashboard {
  monthlyOrders: number;
  monthlyRevenue: number;
  ratingTrend: { date: string; rating: number }[];
  goodRate: number;
}
