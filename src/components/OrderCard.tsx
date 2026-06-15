import Card, { CardBody } from './Card';
import { StatusBadge, DeliveryBadge, CategoryBadge } from './Badges';
import { Clock, MapPin, MessageSquare, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { Order } from '@/types';
import { useAppStore } from '@/store';

interface OrderCardProps {
  order: Order;
  view?: 'resident' | 'craftsman';
}

export default function OrderCard({ order, view = 'resident' }: OrderCardProps) {
  const craftsmen = useAppStore((s) => s.craftsmen);
  const users = useAppStore((s) => s.users);
  const navigate = useNavigate();

  const otherParty = view === 'resident'
    ? craftsmen.find((c) => c.id === order.craftsmanId)
    : users.find((u) => u.id === order.residentId);

  const statusSteps = [
    { key: 'pending', label: '待接单' },
    { key: 'accepted', label: '已接单' },
    { key: 'repairing', label: '修补中' },
    { key: 'checking', label: '待验收' },
    { key: 'completed', label: '已完成' },
  ];

  const currentStep = statusSteps.findIndex((s) => s.key === order.status);

  return (
    <Card hover>
      <CardBody className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900">{order.serviceName}</h3>
              <CategoryBadge category={order.category} />
            </div>
            <p className="text-sm text-gray-500 mt-1">
              订单号: {order.id} · {order.createdAt}
            </p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="flex items-center gap-3 mt-4 p-3 bg-gray-50 rounded-lg">
          <img src={otherParty?.avatar} alt="" className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-sm font-medium text-gray-800">
              {view === 'resident' ? otherParty?.name : otherParty?.name}
            </p>
            <p className="text-xs text-gray-500">
              {view === 'resident' ? '手艺人' : '客户'}
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-600 mt-4 line-clamp-2">{order.description}</p>

        {order.clothesImages.length > 0 && (
          <div className="flex gap-2 mt-3">
            {order.clothesImages.slice(0, 3).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt=""
                className="w-16 h-16 object-cover rounded-lg border border-gray-200"
              />
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>¥{order.price}</span>
          </div>
          <DeliveryBadge method={order.deliveryMethod} />
          {order.address && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="truncate max-w-[200px]">{order.address}</span>
            </div>
          )}
        </div>

        {order.status !== 'pending' && order.status !== 'completed' && order.status !== 'cancelled' && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              {statusSteps.map((step, idx) => (
                <div key={step.key} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      idx <= currentStep
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className={`text-xs mt-1 ${idx <= currentStep ? 'text-amber-600' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {order.rating && (
          <div className="mt-4 p-3 bg-amber-50 rounded-lg">
            <div className="flex items-center gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${s <= order.rating! ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-700">{order.review}</p>
          </div>
        )}

        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50">
          <Link to={`/orders/${order.id}`} className="flex-1">
            <button className="w-full py-2 border border-amber-500 text-amber-600 rounded-lg font-medium hover:bg-amber-50 transition">
              查看详情
            </button>
          </Link>
          <button
            onClick={() => navigate(`/orders/${order.id}`)}
            className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
          >
            <MessageSquare className="w-4 h-4" />
            <span>沟通</span>
          </button>
        </div>
      </CardBody>
    </Card>
  );
}
