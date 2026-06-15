import { useAppStore } from '@/store';
import CraftsmanCard from '@/components/CraftsmanCard';
import Button from '@/components/Button';
import { Scissors, Shirt, Sparkles, Bed, Search, SlidersHorizontal, Trophy, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import type { ServiceCategory } from '@/types';
import { Link } from 'react-router-dom';

const categoryConfig: { key: ServiceCategory | 'all'; label: string; icon: LucideIcon; color: string }[] = [
  { key: 'all', label: '全部', icon: Scissors, color: 'from-gray-500 to-gray-600' },
  { key: 'repair', label: '缝补类', icon: Scissors, color: 'from-amber-500 to-orange-500' },
  { key: 'custom', label: '定制类', icon: Shirt, color: 'from-indigo-500 to-purple-500' },
  { key: 'remake', label: '改造类', icon: Sparkles, color: 'from-emerald-500 to-teal-500' },
  { key: 'home', label: '家纺类', icon: Bed, color: 'from-rose-500 to-pink-500' },
];

const serviceItems = [
  { icon: Scissors, label: '改裤脚', price: '¥20起', color: 'bg-amber-50 text-amber-600' },
  { icon: Shirt, label: '换拉链', price: '¥30起', color: 'bg-blue-50 text-blue-600' },
  { icon: Sparkles, label: '补破洞', price: '¥25起', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Bed, label: '钉扣子', price: '¥10起', color: 'bg-rose-50 text-rose-600' },
  { icon: Scissors, label: '改衣长', price: '¥35起', color: 'bg-purple-50 text-purple-600' },
  { icon: Shirt, label: '收腰身', price: '¥50起', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Sparkles, label: '旧衣翻新', price: '¥80起', color: 'bg-teal-50 text-teal-600' },
  { icon: Bed, label: '窗帘修改', price: '¥50起', color: 'bg-orange-50 text-orange-600' },
];

export default function Home() {
  const craftsmen = useAppStore((s) => s.craftsmen);
  const selectedCategory = useAppStore((s) => s.selectedCategory);
  const setSelectedCategory = useAppStore((s) => s.setSelectedCategory);
  const sortBy = useAppStore((s) => s.sortBy);
  const setSortBy = useAppStore((s) => s.setSortBy);
  const [searchText, setSearchText] = useState('');

  const filteredCraftsmen = craftsmen
    .filter((c) => {
      if (selectedCategory !== 'all' && !c.specialty.includes(selectedCategory)) return false;
      if (searchText) {
        const q = searchText.toLowerCase();
        const nameMatch = c.name.toLowerCase().includes(q);
        const bioMatch = c.bio.toLowerCase().includes(q);
        const serviceMatch = c.services.some((s) =>
          s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
        );
        if (!nameMatch && !bioMatch && !serviceMatch) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'orders') return b.orderCount - a.orderCount;
      if (sortBy === 'distance') {
        const distanceMap: Record<string, number> = { '阳光花园': 1, '翠湖小区': 2, '金色家园': 3, '东方明珠': 4, '世纪花园': 5, '万达华府': 6 };
        const aMin = Math.min(...a.serviceArea.map((s) => distanceMap[s] ?? 99));
        const bMin = Math.min(...b.serviceArea.map((s) => distanceMap[s] ?? 99));
        return aMin - bMin;
      }
      return 0;
    });

  const topCraftsmen = [...craftsmen].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">社区缝纫便民服务</h1>
              <p className="text-lg text-amber-50 mb-6">
                连接社区手艺人，解决小修小补与旧衣改造。让旧物焕发新生，让手艺温暖邻里。
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/craftsmen">
                  <Button variant="secondary" size="lg">
                    寻找手艺人
                  </Button>
                </Link>
                <Link to="/remake">
                  <Button variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">
                    旧衣改造专区
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div>
                  <p className="text-3xl font-bold">{craftsmen.length}</p>
                  <p className="text-sm text-amber-100">认证手艺人</p>
                </div>
                <div className="w-px h-10 bg-white/30" />
                <div>
                  <p className="text-3xl font-bold">
                    {craftsmen.reduce((sum, c) => sum + c.orderCount, 0)}
                  </p>
                  <p className="text-sm text-amber-100">累计服务</p>
                </div>
                <div className="w-px h-10 bg-white/30" />
                <div>
                  <p className="text-3xl font-bold">4.8</p>
                  <p className="text-sm text-amber-100">平均评分</p>
                </div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm" />
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
                alt="缝纫"
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400 ml-2" />
            <input
              type="text"
              placeholder="搜索手艺人或服务..."
              className="flex-1 py-2 outline-none text-gray-700"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <select
                className="outline-none text-sm text-gray-600 bg-transparent"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'distance' | 'orders')}
              >
                <option value="rating">评分最高</option>
                <option value="orders">接单最多</option>
                <option value="distance">距离最近</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">服务分类</h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {serviceItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center p-3 bg-white rounded-xl hover:shadow-md transition cursor-pointer group"
              >
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-2 group-hover:scale-110 transition`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-800">{item.label}</span>
                <span className="text-xs text-amber-600">{item.price}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-bold text-gray-900">社区人气手艺人</h2>
          </div>
          <Link to="/craftsmen" className="text-sm text-amber-600 hover:text-amber-700 flex items-center gap-1">
            查看全部 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {topCraftsmen.map((c, idx) => (
            <div key={c.id} className="relative">
              <div className={`absolute -top-2 -left-2 z-10 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg ${
                idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500' :
                idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                'bg-gradient-to-br from-orange-400 to-orange-500'
              }`}>
                {idx + 1}
              </div>
              <CraftsmanCard craftsman={c} />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">按类型筛选</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {categoryConfig.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                  isActive
                    ? `bg-gradient-to-r ${cat.color} text-white shadow-md`
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCraftsmen.map((c) => (
            <CraftsmanCard key={c.id} craftsman={c} />
          ))}
        </div>
        {filteredCraftsmen.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无符合条件的手艺人</p>
          </div>
        )}
      </div>
    </div>
  );
}
