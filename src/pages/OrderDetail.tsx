import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import Card, { CardBody, CardHeader } from '@/components/Card';
import Button from '@/components/Button';
import { StatusBadge, DeliveryBadge, CategoryBadge, RatingStars } from '@/components/Badges';
import { ArrowLeft, Send, Clock, MapPin, Star } from 'lucide-react';
import { useState } from 'react';
import type { OrderStatus } from '@/types';

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const orders = useAppStore((s) => s.orders);
  const craftsmen = useAppStore((s) => s.craftsmen);
  const users = useAppStore((s) => s.users);
  const currentUser = useAppStore((s) => s.currentUser);
  const updateOrderStatus = useAppStore((s) => s.updateOrderStatus);
  const addOrderMessage = useAppStore((s) => s.addOrderMessage);
  const rateOrder = useAppStore((s) => s.rateOrder);

  const order = orders.find((o) => o.id === id);
  const craftsman = craftsmen.find((c) => c.id === order?.craftsmanId);
  const resident = users.find((u) => u.id === order?.residentId);

  const [message, setMessage] = useState('');
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">订单不存在</p>
        <button onClick={() => navigate('/orders')} className="mt-4 text-amber-600 hover:underline">
          返回订单列表
        </button>
      </div>
    );
  }

  const sendMessage = () => {
    if (!message.trim() || !currentUser) return;
    addOrderMessage(order.id, {
      senderId: currentUser.id,
      content: message,
      type: 'text',
    });
    setMessage('');
  };

  const handleStatusUpdate = (status: OrderStatus) => {
    updateOrderStatus(order.id, status);
  };

  const handleRating = () => {
    rateOrder(order.id, rating, review);
    setShowRating(false);
  };

  const statusFlow: { status: OrderStatus; label: string; role: 'craftsman' | 'resident' }[] = [
    { status: 'accepted', label: '接单', role: 'craftsman' },
    { status: 'repairing', label: '开始修补', role: 'craftsman' },
    { status: 'checking', label: '等待验收', role: 'craftsman' },
    { status: 'completed', label: '确认完成', role: 'resident' },
  ];

  const nextAction = statusFlow.find((s) => {
    if (order.status === 'pending' && s.status === 'accepted') return true;
    if (order.status === 'accepted' && s.status === 'repairing') return true;
    if (order.status === 'repairing' && s.status === 'checking') return true;
    if (order.status === 'checking' && s.status === 'completed') return true;
    return false;
  });

  const canTakeAction = nextAction && currentUser?.role === nextAction.role;

  const isCraftsman = currentUser?.role === 'craftsman';
  const otherParty = isCraftsman ? resident : craftsman;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{order.serviceName}</h1>
                    <p className="text-sm text-gray-500 mt-1">订单号: {order.id}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
              </CardHeader>
              <CardBody>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <img src={otherParty?.avatar} alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-medium text-gray-800">{otherParty?.name}</p>
                    {isCraftsman ? (
                      <p className="text-sm text-gray-500">客户</p>
                    ) : (
                      <div className="flex items-center gap-1 mt-0.5">
                        <RatingStars rating={(craftsman?.rating) || 0} />
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                      <CategoryBadge category={order.category} />
                    </div>
                    <div className="pt-1.5">
                      <p className="text-sm text-gray-500">服务类型</p>
                      <p className="font-medium text-gray-800">{order.serviceName}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="pt-1.5">
                      <p className="text-sm text-gray-500">下单时间</p>
                      <p className="font-medium text-gray-800">{order.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="pt-1.5">
                      <p className="text-sm text-gray-500">交付方式</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <DeliveryBadge method={order.deliveryMethod} />
                        {order.address && <span className="text-sm text-gray-600">{order.address}</span>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-2">需求描述</p>
                  <p className="text-gray-800">{order.description}</p>
                </div>

                {order.clothesImages.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-gray-100">
                    <p className="text-sm text-gray-500 mb-2">衣物照片</p>
                    <div className="flex gap-2">
                      {order.clothesImages.map((img, idx) => (
                        <img key={idx} src={img} alt="" className="w-24 h-24 object-cover rounded-lg" />
                      ))}
                    </div>
                  </div>
                )}

                {order.rating && (
                  <div className="mt-5 p-4 bg-amber-50 rounded-xl">
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-5 h-5 ${
                            s <= order.rating! ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2 font-medium text-gray-800">{order.rating}分</span>
                    </div>
                    <p className="text-sm text-gray-700">{order.review}</p>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  {canTakeAction && (
                    <Button onClick={() => handleStatusUpdate(nextAction!.status)}>
                      {nextAction!.label}
                    </Button>
                  )}
                  {order.status === 'completed' && !order.rating && !isCraftsman && (
                    <Button onClick={() => setShowRating(true)}>评价服务</Button>
                  )}
                  {order.status === 'pending' && !isCraftsman && (
                    <Button variant="danger">取消订单</Button>
                  )}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-bold text-gray-900">在线沟通</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                  {order.messages.length === 0 ? (
                    <p className="text-center text-gray-400 py-8">暂无消息，开始沟通吧</p>
                  ) : (
                    order.messages.map((m) => {
                      const isMine = m.senderId === currentUser?.id;
                      return (
                        <div key={m.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[70%] ${isMine ? 'order-2' : ''}`}>
                            <div
                              className={`px-4 py-2 rounded-2xl ${
                                isMine
                                  ? 'bg-amber-500 text-white rounded-br-md'
                                  : 'bg-gray-100 text-gray-800 rounded-bl-md'
                              }`}
                            >
                              {m.content}
                            </div>
                            <p className={`text-xs text-gray-400 mt-1 ${isMine ? 'text-right' : ''}`}>
                              {m.timestamp}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="输入消息..."
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  />
                  <button
                    className="w-11 h-11 bg-amber-500 text-white rounded-xl flex items-center justify-center hover:bg-amber-600 transition"
                    onClick={sendMessage}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </CardBody>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="font-bold text-gray-900">订单金额</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">服务费</span>
                    <span>¥{order.price}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-3 border-t border-gray-100">
                    <span>合计</span>
                    <span className="text-amber-600">¥{order.price}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      {showRating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">评价服务</h3>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">打分</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      onClick={() => setRating(s)}
                      className="p-1 hover:scale-110 transition"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">评价内容</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  rows={4}
                  placeholder="分享您的服务体验..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setShowRating(false)}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleRating}>
                提交评价
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
