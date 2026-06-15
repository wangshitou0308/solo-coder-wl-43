import { create } from 'zustand';
import type { User, Craftsman, Order, RemakeDemand, Material, Tool, ServiceItem, ServiceCategory, Message, RemakeQuote } from '@/types';
import { mockUsers, mockCraftsmen, mockOrders, mockRemakeDemands, mockMaterials, mockTools, mockDashboard, mockCraftsmanDashboard } from '@/data/mockData';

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
  craftsmen: mockCraftsmen,
  orders: mockOrders,
  remakeDemands: mockRemakeDemands,
  materials: mockMaterials,
  tools: mockTools,
  selectedCategory: 'all',
  sortBy: 'rating',

  setCurrentUser: (user) => set({ currentUser: user }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setSortBy: (sort) => set({ sortBy: sort }),

  createOrder: (order) =>
    set((state) => ({
      orders: [
        {
          ...order,
          id: `o${Date.now()}`,
          status: 'pending',
          createdAt: new Date().toLocaleString('zh-CN'),
          messages: [],
        },
        ...state.orders,
      ],
    })),

  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              acceptedAt: status === 'accepted' ? new Date().toLocaleString('zh-CN') : o.acceptedAt,
              completedAt: status === 'completed' ? new Date().toLocaleString('zh-CN') : o.completedAt,
            }
          : o
      ),
    })),

  addOrderMessage: (orderId, message) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              messages: [
                ...o.messages,
                { ...message, id: `m${Date.now()}`, timestamp: new Date().toLocaleString('zh-CN') },
              ],
            }
          : o
      ),
    })),

  rateOrder: (orderId, rating, review) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, rating, review } : o)),
    })),

  createRemakeDemand: (demand) =>
    set((state) => ({
      remakeDemands: [
        {
          ...demand,
          id: `d${Date.now()}`,
          createdAt: new Date().toLocaleString('zh-CN'),
          status: 'open',
          quotes: [],
          isShowcase: false,
        },
        ...state.remakeDemands,
      ],
    })),

  addRemakeQuote: (demandId, quote) =>
    set((state) => ({
      remakeDemands: state.remakeDemands.map((d) =>
        d.id === demandId
          ? {
              ...d,
              status: 'quoted',
              quotes: [...d.quotes, { ...quote, id: `q${Date.now()}`, createdAt: new Date().toLocaleString('zh-CN') }],
            }
          : d
      ),
    })),

  acceptRemakeQuote: (demandId, quoteId) =>
    set((state) => ({
      remakeDemands: state.remakeDemands.map((d) =>
        d.id === demandId ? { ...d, status: 'accepted', acceptedQuoteId: quoteId } : d
      ),
    })),

  completeRemakeDemand: (demandId, beforeImage, afterImage, isShowcase) =>
    set((state) => ({
      remakeDemands: state.remakeDemands.map((d) =>
        d.id === demandId ? { ...d, status: 'completed', beforeImage, afterImage, isShowcase } : d
      ),
    })),

  addService: (service) =>
    set((state) => ({
      craftsmen: state.craftsmen.map((c) =>
        c.id === service.craftsmanId
          ? { ...c, services: [...c.services, { ...service, id: `s${Date.now()}` }] }
          : c
      ),
    })),

  removeService: (serviceId) =>
    set((state) => ({
      craftsmen: state.craftsmen.map((c) => ({
        ...c,
        services: c.services.filter((s) => s.id !== serviceId),
      })),
    })),

  updateMaterialStock: (materialId, stock) =>
    set((state) => ({
      materials: state.materials.map((m) =>
        m.id === materialId
          ? { ...m, stock, lastRestock: stock > m.stock ? new Date().toLocaleDateString('zh-CN') : m.lastRestock }
          : m
      ),
    })),

  updateToolMaintenance: (toolId, lastMaintenance) =>
    set((state) => ({
      tools: state.tools.map((t) => (t.id === toolId ? { ...t, lastMaintenance, status: 'normal' } : t)),
    })),

  registerCraftsman: (craftsman) =>
    set((state) => ({
      craftsmen: [
        ...state.craftsmen,
        {
          ...craftsman,
          id: `c${Date.now()}`,
          role: 'craftsman',
          rating: 0,
          reviewCount: 0,
          orderCount: 0,
          portfolio: [],
          services: [],
          online: true,
          avgResponseTime: 10,
        },
      ],
    })),
}));

export { mockDashboard, mockCraftsmanDashboard };
