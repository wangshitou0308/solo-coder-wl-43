import { useAppStore } from '@/store';
import OrderCard from '@/components/OrderCard';
import { useState } from 'react';
import type { OrderStatus } from '@/types';

const tabs: { key: OrderStatus | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待接单' },
  { key: 'accepted', label: '已接单' },
  { key: 'repairing', label: '修补中' },
  { key: 'checking', label: '待验收' },
  { key: 'completed', label: '已完成' },
];

export default function OrdersPage() {
  const orders = useAppStore((s) => s.orders);
  const currentUser = useAppStore((s) => s.currentUser);
  const [activeTab, setActiveTab] = useState<OrderStatus | 'all'>('all');

  const myOrders = orders.filter((o) => {
    if (!currentUser) return false;
    if (currentUser.role === 'resident') return o.residentId === currentUser.id;
    if (currentUser.role === 'craftsman') return o.craftsmanId === currentUser.id;
    return true;
  });

  const filteredOrders = activeTab === 'all' ? myOrders : myOrders.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">我的订单</h1>
            <p className="text-gray-500 mt-1">共 {myOrders.length} 个订单</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-2 mb-6 flex overflow-x-auto gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                activeTab === tab.key
                  ? 'bg-amber-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
              <span className="ml-1">
                ({tab.key === 'all' ? myOrders.length : myOrders.filter((o) => o.status === tab.key).length})
              </span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filteredOrders.map((o) => (
            <OrderCard key={o.id} order={o} view={currentUser?.role === 'craftsman' ? 'craftsman' : 'resident'} />
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500">暂无订单</p>
          </div>
        )}
      </div>
    </div>
  );
}
