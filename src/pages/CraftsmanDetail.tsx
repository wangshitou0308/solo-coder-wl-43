import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import Card, { CardBody, CardHeader } from '@/components/Card';
import Button from '@/components/Button';
import { RatingStars, CategoryBadge } from '@/components/Badges';
import { MapPin, Clock, Star, Award, ArrowLeft, Plus, Minus, X } from 'lucide-react';
import { useState } from 'react';
import type { DeliveryMethod, ServiceCategory } from '@/types';
import { useImageUpload } from '@/hooks/useImageUpload';

export default function CraftsmanDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const craftsmen = useAppStore((s) => s.craftsmen);
  const currentUser = useAppStore((s) => s.currentUser);
  const createOrder = useAppStore((s) => s.createOrder);
  const craftsman = craftsmen.find((c) => c.id === id);

  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'reviews'>('services');
  const { images: orderImages, triggerUpload: triggerOrderUpload, InputElement: orderInput, removeImage: removeOrderImage } = useImageUpload();

  if (!craftsman) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">手艺人不存在</p>
        <Link to="/craftsmen" className="mt-4 inline-block text-amber-600 hover:underline">
          返回列表
        </Link>
      </div>
    );
  }

  const selectedServiceItem = craftsman.services.find((s) => s.id === selectedService);
  const totalPrice = selectedServiceItem ? selectedServiceItem.price * quantity : 0;

  const handleSubmitOrder = () => {
    if (!selectedServiceItem || !currentUser) return;
    createOrder({
      residentId: currentUser.id,
      craftsmanId: craftsman.id,
      serviceItemId: selectedServiceItem.id,
      serviceName: selectedServiceItem.name,
      category: selectedServiceItem.category,
      description,
      clothesImages: orderImages.length > 0 ? orderImages : ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300'],
      price: totalPrice,
      deliveryMethod,
      address: currentUser.address,
    });
    setShowOrderModal(false);
    navigate('/orders');
  };

  const categoryLabels: Record<ServiceCategory, string> = {
    repair: '缝补类',
    custom: '定制类',
    remake: '改造类',
    home: '家纺类',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardBody className="p-6">
                <div className="flex items-start gap-5">
                  <div className="relative">
                    <img
                      src={craftsman.avatar}
                      alt={craftsman.name}
                      className="w-24 h-24 rounded-2xl border-4 border-amber-100"
                    />
                    <span
                      className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-3 border-white ${
                        craftsman.online ? 'bg-green-500' : 'bg-gray-400'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h1 className="text-2xl font-bold text-gray-900">{craftsman.name}</h1>
                      {craftsman.online ? (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          在线
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                          离线
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <RatingStars rating={craftsman.rating} size="md" />
                      <span className="text-sm text-gray-500">{craftsman.reviewCount}条评价</span>
                      <span className="text-sm text-gray-500">累计{craftsman.orderCount}单</span>
                    </div>
                    <p className="text-gray-600 mt-3">{craftsman.bio}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {craftsman.specialty.map((s) => (
                        <CategoryBadge key={s} category={s} />
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>服务范围: {craftsman.serviceArea.join('、')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>平均响应 {craftsman.avgResponseTime} 分钟</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex gap-6 border-b border-gray-100 -mx-5 -mb-5 px-5">
                  {[
                    { key: 'services', label: '服务项目' },
                    { key: 'portfolio', label: '作品集' },
                    { key: 'reviews', label: '评价' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as 'services' | 'portfolio' | 'reviews')}
                      className={`pb-4 text-sm font-medium border-b-2 transition ${
                        activeTab === tab.key
                          ? 'border-amber-500 text-amber-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardBody>
                {activeTab === 'services' && (
                  <div className="space-y-3">
                    {craftsman.services.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => {
                          setSelectedService(s.id);
                          setShowOrderModal(true);
                        }}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition ${
                          selectedService === s.id
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                              <Award className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-gray-900">{s.name}</h3>
                                <CategoryBadge category={s.category} />
                              </div>
                              <p className="text-sm text-gray-500 mt-0.5">{s.description}</p>
                              <p className="text-xs text-gray-400 mt-1">预计 {s.duration} 分钟</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-amber-600">¥{s.price}</p>
                            <p className="text-xs text-gray-400">起</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'portfolio' && (
                  <div>
                    {craftsman.portfolio.length > 0 ? (
                      <div className="grid md:grid-cols-2 gap-4">
                        {craftsman.portfolio.map((p) => (
                          <div key={p.id} className="rounded-xl overflow-hidden border border-gray-100">
                            <div className="flex">
                              <div className="flex-1 relative">
                                <img src={p.beforeImage} alt="" className="w-full h-32 object-cover" />
                                <span className="absolute top-2 left-2 px-2 py-0.5 bg-gray-800/70 text-white text-xs rounded">
                                  改造前
                                </span>
                              </div>
                              <div className="flex-1 relative">
                                <img src={p.afterImage} alt="" className="w-full h-32 object-cover" />
                                <span className="absolute top-2 left-2 px-2 py-0.5 bg-amber-500/90 text-white text-xs rounded">
                                  改造后
                                </span>
                              </div>
                            </div>
                            <div className="p-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium text-gray-900">{p.title}</h4>
                                {p.isShowcase && (
                                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">
                                    精选作品
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-500 mt-1">{p.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center py-8 text-gray-500">暂无作品集</p>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {[
                      { name: '张女士', rating: 5, content: '王阿姨手艺非常好，改的裤脚很合身，保留了原边，完全看不出来修改过！', date: '2026-06-10' },
                      { name: '李先生', rating: 5, content: '换拉链很专业，价格公道，还帮我把其他松动的地方也加固了一下', date: '2026-06-05' },
                      { name: '王女士', rating: 4, content: '旧衣改造超出预期，牛仔裤改成的背包非常时尚！', date: '2026-05-28' },
                    ].map((r, idx) => (
                      <div key={idx} className="flex gap-3 pb-4 border-b border-gray-50 last:border-0">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${r.name}`}
                          alt=""
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-800">{r.name}</span>
                            <span className="text-xs text-gray-400">{r.date}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 mt-2">{r.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-lg font-bold text-gray-900">快速预约</h2>
              </CardHeader>
              <CardBody>
                {selectedServiceItem ? (
                  <div>
                    <div className="bg-amber-50 rounded-lg p-3 mb-4">
                      <p className="text-sm font-medium text-gray-800">{selectedServiceItem.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{categoryLabels[selectedServiceItem.category]}</p>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-700">数量</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-3 border-t border-gray-100">
                      <span className="text-gray-600">合计</span>
                      <span className="text-2xl font-bold text-amber-600">¥{totalPrice}</span>
                    </div>
                    <Button className="w-full mt-4" size="lg" onClick={() => setShowOrderModal(true)}>
                      立即预约
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-sm">请从左侧选择服务项目</p>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      {showOrderModal && selectedServiceItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">确认预约</h3>
              <p className="text-sm text-gray-500 mt-1">{selectedServiceItem.name} - ¥{selectedServiceItem.price}</p>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">需求描述</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none resize-none"
                  rows={3}
                  placeholder="请详细描述您的需求..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">衣物照片</label>
                {orderInput}
                <div className="flex gap-2 flex-wrap">
                  {orderImages.map((img, idx) => (
                    <div key={idx} className="relative w-20 h-20">
                      <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                      <button
                        onClick={() => removeOrderImage(idx)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <div
                    onClick={triggerOrderUpload}
                    className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-amber-400 cursor-pointer transition"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="text-xs mt-1">上传图片</span>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">交付方式</label>
                <div className="space-y-2">
                  {[
                    { key: 'pickup' as const, label: '上门取送', desc: '手艺人上门取件，完成后送回' },
                    { key: 'self' as const, label: '自行送达', desc: '您自行送到手艺人处' },
                    { key: 'transfer' as const, label: '小区中转点', desc: '放在小区物业/快递柜中转' },
                  ].map((m) => (
                    <label
                      key={m.key}
                      className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition ${
                        deliveryMethod === m.key
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        checked={deliveryMethod === m.key}
                        onChange={() => setDeliveryMethod(m.key)}
                        className="mt-1 accent-amber-500"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{m.label}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">服务单价</span>
                  <span>¥{selectedServiceItem.price}</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-600">数量</span>
                  <span>x{quantity}</span>
                </div>
                <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t border-gray-200">
                  <span>合计</span>
                  <span className="text-amber-600">¥{totalPrice}</span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setShowOrderModal(false)}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleSubmitOrder}>
                确认下单
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
