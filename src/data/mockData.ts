import type { Craftsman, ServiceItem, Order, RemakeDemand, Material, Tool, User, DashboardData, CraftsmanDashboard, PortfolioItem } from '@/types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: '张女士',
    phone: '138****1234',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang',
    role: 'resident',
    address: '阳光花园小区3号楼2单元501',
    community: '阳光花园',
  },
  {
    id: 'u2',
    name: '李先生',
    phone: '139****5678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li',
    role: 'resident',
    address: '翠湖小区1号楼1单元302',
    community: '翠湖小区',
  },
];

export const mockPortfolio: PortfolioItem[] = [
  {
    id: 'p1',
    title: '旧牛仔裤改造背包',
    beforeImage: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    afterImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    description: '将过时的牛仔裤改造成时尚背包',
    isShowcase: true,
  },
  {
    id: 'p2',
    title: '大人T恤改童装',
    beforeImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    afterImage: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400',
    description: '爸爸的旧T恤改成宝宝的可爱上衣',
    isShowcase: true,
  },
  {
    id: 'p3',
    title: '旧毛衣翻新',
    beforeImage: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
    afterImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
    description: '起球毛衣重新编织焕然一新',
    isShowcase: false,
  },
];

const craftsman1Services: ServiceItem[] = [
  { id: 's1', craftsmanId: 'c1', name: '改裤脚', category: 'repair', description: '专业改裤脚，保留原边', price: 20, duration: 30 },
  { id: 's2', craftsmanId: 'c1', name: '换拉链', category: 'repair', description: '更换各种拉链', price: 30, duration: 45 },
  { id: 's3', craftsmanId: 'c1', name: '补破洞', category: 'repair', description: '无痕修补各种破洞', price: 25, duration: 40 },
  { id: 's4', craftsmanId: 'c1', name: '钉扣子', category: 'repair', description: '各种纽扣缝制', price: 10, duration: 15 },
  { id: 's5', craftsmanId: 'c1', name: '旧衣翻新', category: 'remake', description: '旧衣整体翻新处理', price: 80, duration: 120 },
  { id: 's6', craftsmanId: 'c1', name: '大人改童装', category: 'remake', description: '成人衣物改造成童装', price: 60, duration: 90 },
];

const craftsman2Services: ServiceItem[] = [
  { id: 's7', craftsmanId: 'c2', name: '改衣长', category: 'custom', description: '修改衣服长短', price: 35, duration: 45 },
  { id: 's8', craftsmanId: 'c2', name: '收放腰身', category: 'custom', description: '调整腰身肥瘦', price: 50, duration: 60 },
  { id: 's9', craftsmanId: 'c2', name: '改肩宽', category: 'custom', description: '修改肩宽尺寸', price: 60, duration: 75 },
  { id: 's10', craftsmanId: 'c2', name: '旧衣改宠物衣', category: 'remake', description: '旧衣改造成宠物服装', price: 45, duration: 60 },
];

const craftsman3Services: ServiceItem[] = [
  { id: 's11', craftsmanId: 'c3', name: '床单改尺寸', category: 'home', description: '床品尺寸修改', price: 40, duration: 60 },
  { id: 's12', craftsmanId: 'c3', name: '窗帘修改', category: 'home', description: '窗帘长短修改', price: 50, duration: 75 },
  { id: 's13', craftsmanId: 'c3', name: '沙发套翻新', category: 'home', description: '沙发套更换或翻新', price: 150, duration: 180 },
  { id: 's14', craftsmanId: 'c3', name: '抱枕制作', category: 'home', description: '定制各种抱枕', price: 35, duration: 45 },
];

export const mockCraftsmen: Craftsman[] = [
  {
    id: 'c1',
    name: '王阿姨',
    phone: '136****1111',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangayi',
    role: 'craftsman',
    specialty: ['repair', 'remake'],
    serviceArea: ['阳光花园', '翠湖小区', '金色家园'],
    bio: '从事缝纫行业20年，擅长各类缝补和旧衣改造，手艺精湛，细心负责。',
    rating: 4.9,
    reviewCount: 328,
    orderCount: 520,
    portfolio: mockPortfolio,
    services: craftsman1Services,
    online: true,
    avgResponseTime: 5,
    community: '阳光花园',
  },
  {
    id: 'c2',
    name: '李师傅',
    phone: '137****2222',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisfu',
    role: 'craftsman',
    specialty: ['custom', 'remake'],
    serviceArea: ['翠湖小区', '东方明珠', '世纪花园'],
    bio: '专业裁缝15年，擅长高级定制修改，曾在服装品牌担任版师。',
    rating: 4.8,
    reviewCount: 256,
    orderCount: 412,
    portfolio: [mockPortfolio[1]],
    services: craftsman2Services,
    online: true,
    avgResponseTime: 8,
    community: '翠湖小区',
  },
  {
    id: 'c3',
    name: '陈大姐',
    phone: '135****3333',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chendajie',
    role: 'craftsman',
    specialty: ['home', 'repair'],
    serviceArea: ['阳光花园', '金色家园', '万达华府'],
    bio: '家纺类服务专家，擅长窗帘、床品、沙发套等家居布艺制作与修改。',
    rating: 4.7,
    reviewCount: 189,
    orderCount: 298,
    portfolio: [],
    services: craftsman3Services,
    online: false,
    avgResponseTime: 12,
    community: '金色家园',
  },
];

export const mockOrders: Order[] = [
  {
    id: 'o1',
    residentId: 'u1',
    craftsmanId: 'c1',
    serviceItemId: 's1',
    serviceName: '改裤脚',
    category: 'repair',
    description: '两条牛仔裤需要改短2cm，保留原边',
    clothesImages: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=300'],
    price: 40,
    deliveryMethod: 'pickup',
    address: '阳光花园小区3号楼2单元501',
    status: 'repairing',
    createdAt: '2026-06-14 10:30',
    acceptedAt: '2026-06-14 10:45',
    messages: [
      { id: 'm1', senderId: 'u1', content: '你好，我这两条裤子需要改短', timestamp: '2026-06-14 10:30', type: 'text' },
      { id: 'm2', senderId: 'c1', content: '好的，收到，请问需要保留原边吗？', timestamp: '2026-06-14 10:33', type: 'text' },
      { id: 'm3', senderId: 'u1', content: '需要的，谢谢', timestamp: '2026-06-14 10:35', type: 'text' },
    ],
  },
  {
    id: 'o2',
    residentId: 'u1',
    craftsmanId: 'c1',
    serviceItemId: 's2',
    serviceName: '换拉链',
    category: 'repair',
    description: '外套拉链坏了需要更换',
    clothesImages: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300'],
    price: 30,
    deliveryMethod: 'self',
    status: 'completed',
    createdAt: '2026-06-10 14:20',
    acceptedAt: '2026-06-10 14:35',
    completedAt: '2026-06-11 16:00',
    messages: [],
    rating: 5,
    review: '手艺很好，换的拉链很顺滑，价格公道！',
  },
  {
    id: 'o3',
    residentId: 'u2',
    craftsmanId: 'c2',
    serviceItemId: 's8',
    serviceName: '收放腰身',
    category: 'custom',
    description: '连衣裙腰部需要收小3cm',
    clothesImages: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300'],
    price: 50,
    deliveryMethod: 'transfer',
    address: '翠湖小区物业快递柜',
    status: 'pending',
    createdAt: '2026-06-15 09:00',
    messages: [],
  },
];

export const mockRemakeDemands: RemakeDemand[] = [
  {
    id: 'd1',
    residentId: 'u1',
    residentName: '张女士',
    title: '旧牛仔裤想改成宠物衣服',
    description: '有3条不穿的牛仔裤，想改造成我家狗狗的衣服，狗狗大约10斤重',
    clothesImages: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=300'],
    budget: 80,
    createdAt: '2026-06-14 15:00',
    status: 'quoted',
    quotes: [
      {
        id: 'q1',
        demandId: 'd1',
        craftsmanId: 'c1',
        craftsmanName: '王阿姨',
        craftsmanAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangayi',
        price: 90,
        duration: 120,
        description: '可以改，每条30元，3条共90元，包含配饰',
        createdAt: '2026-06-14 15:30',
      },
      {
        id: 'q2',
        demandId: 'd1',
        craftsmanId: 'c2',
        craftsmanName: '李师傅',
        craftsmanAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisfu',
        price: 100,
        duration: 90,
        description: '专业改造，保证合身，可免费调整一次',
        createdAt: '2026-06-14 16:00',
      },
    ],
    isShowcase: false,
  },
  {
    id: 'd2',
    residentId: 'u2',
    residentName: '李先生',
    title: '大人羽绒服改童装',
    description: '我的羽绒服不穿了，想改成5岁孩子穿的，羽绒可以保留使用',
    clothesImages: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=300'],
    budget: 150,
    createdAt: '2026-06-13 11:20',
    status: 'open',
    quotes: [],
    isShowcase: false,
  },
];

export const mockMaterials: Material[] = [
  { id: 'mat1', name: '白色缝纫线', category: '缝纫线', stock: 15, minStock: 5, unit: '卷', lastRestock: '2026-06-01' },
  { id: 'mat2', name: '黑色缝纫线', category: '缝纫线', stock: 20, minStock: 5, unit: '卷', lastRestock: '2026-06-01' },
  { id: 'mat3', name: '尼龙拉链5号', category: '拉链', stock: 3, minStock: 10, unit: '条', lastRestock: '2026-05-20' },
  { id: 'mat4', name: '树脂纽扣20mm', category: '纽扣', stock: 50, minStock: 20, unit: '颗', lastRestock: '2026-06-05' },
  { id: 'mat5', name: '白色衬布', category: '衬布', stock: 8, minStock: 5, unit: '米', lastRestock: '2026-06-10' },
  { id: 'mat6', name: '松紧带宽1cm', category: '松紧带', stock: 2, minStock: 10, unit: '米', lastRestock: '2026-05-15' },
];

export const mockTools: Tool[] = [
  { id: 't1', name: '工业缝纫机', brand: '兄弟', purchaseDate: '2023-03-15', maintenanceCycle: 90, lastMaintenance: '2026-04-10', status: 'normal' },
  { id: 't2', name: '锁边机', brand: '重机', purchaseDate: '2022-08-20', maintenanceCycle: 120, lastMaintenance: '2026-01-15', status: 'normal' },
  { id: 't3', name: '蒸汽熨斗', brand: '飞利浦', purchaseDate: '2024-01-10', maintenanceCycle: 180, lastMaintenance: '2026-03-20', status: 'maintenance' },
  { id: 't4', name: '裁剪刀', brand: '张小泉', purchaseDate: '2025-06-01', maintenanceCycle: 365, lastMaintenance: '2025-12-01', status: 'normal' },
];

export const mockDashboard: DashboardData = {
  todayOrders: 12,
  serviceDistribution: [
    { category: 'repair', count: 6 },
    { category: 'custom', count: 3 },
    { category: 'remake', count: 2 },
    { category: 'home', count: 1 },
  ],
  communityDistribution: [
    { community: '阳光花园', count: 5 },
    { community: '翠湖小区', count: 4 },
    { community: '金色家园', count: 2 },
    { community: '东方明珠', count: 1 },
  ],
  onlineCraftsmen: 2,
  avgResponseTime: 7,
};

export const mockCraftsmanDashboard: CraftsmanDashboard = {
  monthlyOrders: 45,
  monthlyRevenue: 3280,
  ratingTrend: [
    { date: '01月', rating: 4.7 },
    { date: '02月', rating: 4.8 },
    { date: '03月', rating: 4.8 },
    { date: '04月', rating: 4.9 },
    { date: '05月', rating: 4.9 },
    { date: '06月', rating: 4.9 },
  ],
  goodRate: 98,
};
