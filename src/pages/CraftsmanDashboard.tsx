import { useAppStore, mockCraftsmanDashboard } from '@/store';
import Card, { CardBody, CardHeader } from '@/components/Card';
import Button from '@/components/Button';
import { CategoryBadge } from '@/components/Badges';
import { TrendingUp, DollarSign, ShoppingBag, Star, Plus, Trash2, Package, Clock } from 'lucide-react';
import { useState } from 'react';
import type { ServiceCategory } from '@/types';

export default function CraftsmanDashboard() {
  const currentUser = useAppStore((s) => s.currentUser);
  const craftsmen = useAppStore((s) => s.craftsmen);
  const orders = useAppStore((s) => s.orders);
  const addService = useAppStore((s) => s.addService);
  const removeService = useAppStore((s) => s.removeService);

  const [showAddService, setShowAddService] = useState(false);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceCategory, setNewServiceCategory] = useState<ServiceCategory>('repair');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [newServicePrice, setNewServicePrice] = useState(0);
  const [newServiceDuration, setNewServiceDuration] = useState(30);

  const craftsman = craftsmen.find((c) => c.id === currentUser?.id);
  const myOrders = orders.filter((o) => o.craftsmanId === currentUser?.id);
  const pendingOrders = myOrders.filter((o) => o.status === 'pending').length;
  const completedOrders = myOrders.filter((o) => o.status === 'completed').length;

  const handleAddService = () => {
    if (!craftsman || !newServiceName) return;
    addService({
      craftsmanId: craftsman.id,
      name: newServiceName,
      category: newServiceCategory,
      description: newServiceDesc,
      price: newServicePrice,
      duration: newServiceDuration,
    });
    setShowAddService(false);
    setNewServiceName('');
    setNewServiceDesc('');
    setNewServicePrice(0);
    setNewServiceDuration(30);
  };

  const categoryOptions: { key: ServiceCategory; label: string }[] = [
    { key: 'repair', label: '缝补类' },
    { key: 'custom', label: '定制类' },
    { key: 'remake', label: '改造类' },
    { key: 'home', label: '家纺类' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">工作台</h1>
          <p className="text-gray-500 mt-1">欢迎回来，{currentUser?.name}</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">本月订单</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{mockCraftsmanDashboard.monthlyOrders}</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>较上月 +12%</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">本月收入</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">¥{mockCraftsmanDashboard.monthlyRevenue}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>较上月 +8%</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">好评率</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{mockCraftsmanDashboard.goodRate}%</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-gray-500">
                <span>累计{craftsman?.reviewCount || 0}条评价</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">待处理订单</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{pendingOrders}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-gray-500">
                <span>已完成{completedOrders}单</span>
              </div>
            </CardBody>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">评分趋势</h2>
            </div>
          </CardHeader>
          <CardBody>
            <div className="flex items-end justify-between h-40 gap-4">
              {mockCraftsmanDashboard.ratingTrend.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-amber-500 to-amber-300 rounded-t-lg transition-all hover:from-amber-600 hover:to-amber-400"
                    style={{ height: `${(item.rating / 5) * 100}%` }}
                  />
                  <span className="text-xs text-gray-500 mt-2">{item.date}</span>
                  <span className="text-xs font-medium text-gray-700">{item.rating}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">我的服务项目</h2>
              <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowAddService(true)}>
                添加服务
              </Button>
            </div>
          </CardHeader>
          <CardBody>
            {craftsman && craftsman.services.length > 0 ? (
              <div className="divide-y divide-gray-50">
                {craftsman.services.map((s) => (
                  <div key={s.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-800">{s.name}</p>
                          <CategoryBadge category={s.category} />
                        </div>
                        <p className="text-sm text-gray-500">{s.description}</p>
                        <p className="text-xs text-gray-400 mt-0.5">预计{s.duration}分钟</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-amber-600">¥{s.price}</p>
                      <button
                        onClick={() => removeService(s.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-8 text-gray-500">暂无服务项目，点击右上角添加</p>
            )}
          </CardBody>
        </Card>
      </div>

      {showAddService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">添加服务项目</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">服务名称</label>
                <input
                  type="text"
                  value={newServiceName}
                  onChange={(e) => setNewServiceName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="如：改裤脚"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">服务类型</label>
                <select
                  value={newServiceCategory}
                  onChange={(e) => setNewServiceCategory(e.target.value as ServiceCategory)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">服务描述</label>
                <textarea
                  rows={2}
                  value={newServiceDesc}
                  onChange={(e) => setNewServiceDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  placeholder="请简要描述服务内容"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">价格 (元)</label>
                  <input
                    type="number"
                    value={newServicePrice}
                    onChange={(e) => setNewServicePrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">预计用时 (分钟)</label>
                  <input
                    type="number"
                    value={newServiceDuration}
                    onChange={(e) => setNewServiceDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setShowAddService(false)}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleAddService}>
                添加
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
