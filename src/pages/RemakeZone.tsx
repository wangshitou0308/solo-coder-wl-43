import { useState } from 'react';
import { useAppStore } from '@/store';
import Card, { CardBody } from '@/components/Card';
import Button from '@/components/Button';
import { Sparkles, Plus, DollarSign, User, Check, Award, X } from 'lucide-react';
import type { RemakeDemand } from '@/types';
import { useImageUpload } from '@/hooks/useImageUpload';

export default function RemakeZone() {
  const remakeDemands = useAppStore((s) => s.remakeDemands);
  const currentUser = useAppStore((s) => s.currentUser);
  const createRemakeDemand = useAppStore((s) => s.createRemakeDemand);
  const addRemakeQuote = useAppStore((s) => s.addRemakeQuote);
  const acceptRemakeQuote = useAppStore((s) => s.acceptRemakeQuote);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedDemand, setSelectedDemand] = useState<RemakeDemand | null>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quotePrice, setQuotePrice] = useState(0);
  const [quoteDuration, setQuoteDuration] = useState(60);
  const [quoteDescription, setQuoteDescription] = useState('');

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newBudget, setNewBudget] = useState(0);
  const { images: demandImages, triggerUpload: triggerDemandUpload, InputElement: demandInput, removeImage: removeDemandImage } = useImageUpload();

  const showcaseItems = remakeDemands.filter((d) => d.isShowcase && d.status === 'completed');

  const handleCreateDemand = () => {
    if (!currentUser) return;
    createRemakeDemand({
      residentId: currentUser.id,
      residentName: currentUser.name,
      title: newTitle,
      description: newDescription,
      clothesImages: demandImages.length > 0 ? demandImages : ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300'],
      budget: newBudget,
    });
    setShowCreateModal(false);
    setNewTitle('');
    setNewDescription('');
    setNewBudget(0);
  };

  const handleQuote = () => {
    if (!currentUser || !selectedDemand) return;
    addRemakeQuote(selectedDemand.id, {
      demandId: selectedDemand.id,
      craftsmanId: currentUser.id,
      craftsmanName: currentUser.name,
      craftsmanAvatar: currentUser.avatar,
      price: quotePrice,
      duration: quoteDuration,
      description: quoteDescription,
    });
    setShowQuoteModal(false);
    setQuotePrice(0);
    setQuoteDuration(60);
    setQuoteDescription('');
    setSelectedDemand(null);
  };

  const statusLabels: Record<RemakeDemand['status'], { label: string; color: string }> = {
    open: { label: '等待报价', color: 'bg-yellow-100 text-yellow-800' },
    quoted: { label: '已有报价', color: 'bg-blue-100 text-blue-800' },
    accepted: { label: '已接单', color: 'bg-purple-100 text-purple-800' },
    completed: { label: '已完成', color: 'bg-green-100 text-green-800' },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-8 h-8" />
                <h1 className="text-3xl font-bold">旧衣改造专区</h1>
              </div>
              <p className="text-emerald-50">发布改造需求，让手艺人帮您的旧衣焕发新生</p>
            </div>
            {currentUser?.role === 'resident' && (
              <Button variant="secondary" size="lg" leftIcon={<Plus className="w-5 h-5" />} onClick={() => setShowCreateModal(true)}>
                发布需求
              </Button>
            )}
          </div>
        </div>
      </div>

      {showcaseItems.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-bold text-gray-900">精选改造案例</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {showcaseItems.map((item) => (
              <Card key={item.id} hover>
                <CardBody className="p-0">
                  <div className="flex">
                    <div className="flex-1 relative">
                      <img src={item.beforeImage} alt="" className="w-full h-40 object-cover" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-gray-800/70 text-white text-xs rounded">
                        改造前
                      </span>
                    </div>
                    <div className="flex-1 relative">
                      <img src={item.afterImage} alt="" className="w-full h-40 object-cover" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-emerald-500/90 text-white text-xs rounded">
                        改造后
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.residentName}`}
                        alt=""
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-gray-600">{item.residentName}</span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">改造需求广场</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {remakeDemands.map((demand) => (
            <Card key={demand.id} hover onClick={() => setSelectedDemand(demand)}>
              <CardBody className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${demand.residentName}`}
                      alt=""
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{demand.residentName}</p>
                      <p className="text-xs text-gray-500">{demand.createdAt}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusLabels[demand.status].color}`}>
                    {statusLabels[demand.status].label}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{demand.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{demand.description}</p>
                {demand.clothesImages.length > 0 && (
                  <div className="flex gap-2 mb-3">
                    {demand.clothesImages.slice(0, 3).map((img, idx) => (
                      <img key={idx} src={img} alt="" className="w-16 h-16 object-cover rounded-lg" />
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span>预算 ¥{demand.budget}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4 text-gray-400" />
                      <span>{demand.quotes.length}人报价</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    查看详情
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      {selectedDemand && !showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedDemand.title}</h3>
                <span className={`mt-1 inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${statusLabels[selectedDemand.status].color}`}>
                  {statusLabels[selectedDemand.status].label}
                </span>
              </div>
              <button onClick={() => setSelectedDemand(null)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedDemand.residentName}`}
                  alt=""
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-medium text-gray-800">{selectedDemand.residentName}</p>
                  <p className="text-sm text-gray-500">{selectedDemand.createdAt}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">{selectedDemand.description}</p>
              {selectedDemand.clothesImages.length > 0 && (
                <div className="flex gap-2 mb-5">
                  {selectedDemand.clothesImages.map((img, idx) => (
                    <img key={idx} src={img} alt="" className="w-24 h-24 object-cover rounded-lg" />
                  ))}
                </div>
              )}
              <div className="flex items-center gap-6 mb-5 p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-500">预算</p>
                  <p className="text-xl font-bold text-amber-600">¥{selectedDemand.budget}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">收到报价</p>
                  <p className="text-xl font-bold text-gray-800">{selectedDemand.quotes.length}个</p>
                </div>
              </div>

              {selectedDemand.quotes.length > 0 && (
                <div className="mb-5">
                  <h4 className="font-semibold text-gray-800 mb-3">收到的报价</h4>
                  <div className="space-y-3">
                    {selectedDemand.quotes.map((quote) => (
                      <div key={quote.id} className={`p-4 rounded-xl border-2 ${
                        selectedDemand.acceptedQuoteId === quote.id
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-100'
                      }`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <img src={quote.craftsmanAvatar} alt="" className="w-10 h-10 rounded-full" />
                            <div>
                              <p className="font-medium text-gray-800">{quote.craftsmanName}</p>
                              <p className="text-xs text-gray-500">{quote.createdAt}</p>
                            </div>
                          </div>
                          {selectedDemand.acceptedQuoteId === quote.id && (
                            <span className="flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                              <Check className="w-3 h-3" />
                              已选中
                            </span>
                          )}
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">报价</p>
                            <p className="text-lg font-bold text-amber-600">¥{quote.price}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">预计用时</p>
                            <p className="text-lg font-bold text-gray-800">{quote.duration}分钟</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">{quote.description}</p>
                        {currentUser?.role === 'resident' && selectedDemand.status === 'quoted' && (
                          <Button
                            className="mt-3 w-full"
                            size="sm"
                            onClick={() => acceptRemakeQuote(selectedDemand.id, quote.id)}
                          >
                            选择此报价
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentUser?.role === 'craftsman' && selectedDemand.status !== 'completed' && (
                <Button className="w-full" onClick={() => setShowQuoteModal(true)}>
                  我要报价
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {showQuoteModal && selectedDemand && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">提交报价</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">报价金额 (元)</label>
                <input
                  type="number"
                  value={quotePrice}
                  onChange={(e) => setQuotePrice(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="请输入报价"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">预计用时 (分钟)</label>
                <input
                  type="number"
                  value={quoteDuration}
                  onChange={(e) => setQuoteDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">方案说明</label>
                <textarea
                  rows={3}
                  value={quoteDescription}
                  onChange={(e) => setQuoteDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  placeholder="请描述您的改造方案..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => { setShowQuoteModal(false); setSelectedDemand(null); }}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleQuote}>
                提交报价
              </Button>
            </div>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">发布改造需求</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">需求标题</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="如：旧牛仔裤想改成背包"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">详细描述</label>
                <textarea
                  rows={4}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  placeholder="请详细描述您的改造需求..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">预算 (元)</label>
                <input
                  type="number"
                  value={newBudget}
                  onChange={(e) => setNewBudget(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="请输入预算金额"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">衣物照片</label>
                {demandInput}
                <div className="flex gap-2 flex-wrap">
                  {demandImages.map((img, idx) => (
                    <div key={idx} className="relative w-20 h-20">
                      <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                      <button
                        onClick={() => removeDemandImage(idx)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <div
                    onClick={triggerDemandUpload}
                    className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-emerald-400 cursor-pointer transition"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="text-xs mt-1">上传图片</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setShowCreateModal(false)}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleCreateDemand}>
                发布需求
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
