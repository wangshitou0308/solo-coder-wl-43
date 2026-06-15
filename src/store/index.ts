import { create } from 'zustand';
import type { User, Craftsman, Order, RemakeDemand, Material, Tool, ServiceItem, ServiceCategory, Message, RemakeQuote, OrderStatus, UserRole } from '@/types';
import { mockUsers, mockCraftsmen, mockOrders, mockRemakeDemands, mockMaterials, mockTools, mockDashboard, mockCraftsmanDashboard } from '@/data/mockData';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

interface AppState {
  currentUser: User | null;
  users: User[];
  craftsmen: Craftsman[];
  orders: Order[];
  remakeDemands: RemakeDemand[];
  materials: Material[];
  tools: Tool[];
  selectedCategory: ServiceCategory | 'all';
  sortBy: 'rating' | 'distance' | 'orders';

  setCurrentUser: (user: User | null) => void;
  setSelectedCategory: (cat: ServiceCategory | 'all') => void;
  setSortBy: (sort: 'rating' | 'distance' | 'orders') => void;

  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'messages'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addOrderMessage: (orderId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  rateOrder: (orderId: string, rating: number, review: string) => void;

  createRemakeDemand: (demand: Omit<RemakeDemand, 'id' | 'createdAt' | 'status' | 'quotes' | 'isShowcase'>) => void;
  addRemakeQuote: (demandId: string, quote: Omit<RemakeQuote, 'id' | 'createdAt'>) => void;
  acceptRemakeQuote: (demandId: string, quoteId: string) => void;
  completeRemakeDemand: (demandId: string, beforeImage: string, afterImage: string, isShowcase: boolean) => void;

  addService: (service: Omit<ServiceItem, 'id'>) => void;
  removeService: (serviceId: string) => void;

  updateMaterialStock: (materialId: string, stock: number) => void;
  updateToolMaintenance: (toolId: string, lastMaintenance: string) => void;

  registerCraftsman: (craftsman: Omit<Craftsman, 'id' | 'rating' | 'reviewCount' | 'orderCount' | 'portfolio' | 'services' | 'online' | 'avgResponseTime' | 'role'>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: mockUsers[0],
  users: mockUsers,
  craftsmen: loadFromStorage<Craftsman[]>('craftsmen', mockCraftsmen),
  orders: loadFromStorage<Order[]>('orders', mockOrders),
  remakeDemands: loadFromStorage<RemakeDemand[]>('remakeDemands', mockRemakeDemands),
  materials: loadFromStorage<Material[]>('materials', mockMaterials),
  tools: loadFromStorage<Tool[]>('tools', mockTools),
  selectedCategory: 'all',
  sortBy: 'rating',

  setCurrentUser: (user) => set({ currentUser: user }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setSortBy: (sort) => set({ sortBy: sort }),

  createOrder: (order) =>
    set((state) => {
      const newOrder: Order = {
        ...order,
        id: `o${Date.now()}`,
        status: 'pending' as OrderStatus,
        createdAt: new Date().toLocaleString('zh-CN'),
        messages: [],
      };
      const orders = [newOrder, ...state.orders];
      saveToStorage('orders', orders);
      return { orders };
    }),

  updateOrderStatus: (orderId, status) =>
    set((state) => {
      const orders = state.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              acceptedAt: status === 'accepted' ? new Date().toLocaleString('zh-CN') : o.acceptedAt,
              completedAt: status === 'completed' ? new Date().toLocaleString('zh-CN') : o.completedAt,
            }
          : o
      );
      saveToStorage('orders', orders);
      return { orders };
    }),

  addOrderMessage: (orderId, message) =>
    set((state) => {
      const orders = state.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              messages: [
                ...o.messages,
                { ...message, id: `m${Date.now()}`, timestamp: new Date().toLocaleString('zh-CN') },
              ],
            }
          : o
      );
      saveToStorage('orders', orders);
      return { orders };
    }),

  rateOrder: (orderId, rating, review) =>
    set((state) => {
      const orders = state.orders.map((o) => (o.id === orderId ? { ...o, rating, review } : o));
      saveToStorage('orders', orders);
      return { orders };
    }),

  createRemakeDemand: (demand) =>
    set((state) => {
      const newDemand: RemakeDemand = {
        ...demand,
        id: `d${Date.now()}`,
        createdAt: new Date().toLocaleString('zh-CN'),
        status: 'open' as RemakeDemand['status'],
        quotes: [],
        isShowcase: false,
      };
      const remakeDemands = [newDemand, ...state.remakeDemands];
      saveToStorage('remakeDemands', remakeDemands);
      return { remakeDemands };
    }),

  addRemakeQuote: (demandId, quote) =>
    set((state) => {
      const remakeDemands = state.remakeDemands.map((d) =>
        d.id === demandId
          ? {
              ...d,
              status: 'quoted' as RemakeDemand['status'],
              quotes: [...d.quotes, { ...quote, id: `q${Date.now()}`, createdAt: new Date().toLocaleString('zh-CN') }],
            }
          : d
      );
      saveToStorage('remakeDemands', remakeDemands);
      return { remakeDemands };
    }),

  acceptRemakeQuote: (demandId, quoteId) =>
    set((state) => {
      const remakeDemands = state.remakeDemands.map((d) =>
        d.id === demandId ? { ...d, status: 'accepted' as RemakeDemand['status'], acceptedQuoteId: quoteId } : d
      );
      saveToStorage('remakeDemands', remakeDemands);
      return { remakeDemands };
    }),

  completeRemakeDemand: (demandId, beforeImage, afterImage, isShowcase) =>
    set((state) => {
      const remakeDemands = state.remakeDemands.map((d) =>
        d.id === demandId ? { ...d, status: 'completed' as RemakeDemand['status'], beforeImage, afterImage, isShowcase } : d
      );
      saveToStorage('remakeDemands', remakeDemands);
      return { remakeDemands };
    }),

  addService: (service) =>
    set((state) => {
      const craftsmen = state.craftsmen.map((c) =>
        c.id === service.craftsmanId
          ? { ...c, services: [...c.services, { ...service, id: `s${Date.now()}` }] }
          : c
      );
      saveToStorage('craftsmen', craftsmen);
      return { craftsmen };
    }),

  removeService: (serviceId) =>
    set((state) => {
      const craftsmen = state.craftsmen.map((c) => ({
        ...c,
        services: c.services.filter((s) => s.id !== serviceId),
      }));
      saveToStorage('craftsmen', craftsmen);
      return { craftsmen };
    }),

  updateMaterialStock: (materialId, stock) =>
    set((state) => {
      const materials = state.materials.map((m) =>
        m.id === materialId
          ? { ...m, stock, lastRestock: stock > m.stock ? new Date().toLocaleDateString('zh-CN') : m.lastRestock }
          : m
      );
      saveToStorage('materials', materials);
      return { materials };
    }),

  updateToolMaintenance: (toolId, lastMaintenance) =>
    set((state) => {
      const tools = state.tools.map((t) => (t.id === toolId ? { ...t, lastMaintenance, status: 'normal' as Tool['status'] } : t));
      saveToStorage('tools', tools);
      return { tools };
    }),

  registerCraftsman: (craftsman) =>
    set((state) => {
      const newCraftsman: Craftsman = {
        ...craftsman,
        id: `c${Date.now()}`,
        role: 'craftsman' as UserRole,
        rating: 0,
        reviewCount: 0,
        orderCount: 0,
        portfolio: [],
        services: [],
        online: true,
        avgResponseTime: 10,
      };
      const craftsmen = [...state.craftsmen, newCraftsman];
      saveToStorage('craftsmen', craftsmen);
      return { craftsmen };
    }),
}));

export { mockDashboard, mockCraftsmanDashboard };
