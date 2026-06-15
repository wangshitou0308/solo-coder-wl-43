import { useAppStore } from '@/store';
import CraftsmanCard from '@/components/CraftsmanCard';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import type { ServiceCategory } from '@/types';

const categories = [
  { key: 'all' as const, label: '全部类型' },
  { key: 'repair' as const, label: '缝补类' },
  { key: 'custom' as const, label: '定制类' },
  { key: 'remake' as const, label: '改造类' },
  { key: 'home' as const, label: '家纺类' },
];

export default function CraftsmenList() {
  const craftsmen = useAppStore((s) => s.craftsmen);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState<ServiceCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'orders' | 'response'>('rating');
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = craftsmen
    .filter((c) => {
      if (category !== 'all' && !c.specialty.includes(category)) return false;
      if (searchText) {
        const q = searchText.toLowerCase();
        const nameMatch = c.name.toLowerCase().includes(q);
        const bioMatch = c.bio.toLowerCase().includes(q);
        const serviceMatch = c.services.some((s) =>
          s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
        );
        if (!nameMatch && !bioMatch && !serviceMatch) return false;
      }
      if (c.rating < minRating) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'orders') return b.orderCount - a.orderCount;
      return a.avgResponseTime - b.avgResponseTime;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">手艺人列表</h1>
            <p className="text-gray-500 mt-1">共找到 {filtered.length} 位手艺人</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索手艺人或服务..."
              className="flex-1 py-2 outline-none"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition ${
                showFilters ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">筛选</span>
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">最低评分</label>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value={0}>全部</option>
                  <option value={4}>4分以上</option>
                  <option value={4.5}>4.5分以上</option>
                  <option value={4.8}>4.8分以上</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">排序方式</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'rating' | 'orders' | 'response')}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="rating">评分最高</option>
                  <option value="orders">接单最多</option>
                  <option value="response">响应最快</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                category === cat.key
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <CraftsmanCard key={c.id} craftsman={c} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500">暂无符合条件的手艺人</p>
          </div>
        )}
      </div>
    </div>
  );
}
