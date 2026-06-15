import { useAppStore, mockDashboard } from '@/store';
import Card, { CardBody, CardHeader } from '@/components/Card';
import { RatingStars } from '@/components/Badges';
import {
  ShoppingBag, Users, Clock, TrendingUp, MapPin, Scissors, Shirt, Sparkles, Bed, Trophy, Star
} from 'lucide-react';

export default function AdminDashboard() {
  const craftsmen = useAppStore((s) => s.craftsmen);
  const orders = useAppStore((s) => s.orders);

  const categoryColors = {
    repair: 'bg-amber-500',
    custom: 'bg-indigo-500',
    remake: 'bg-emerald-500',
    home: 'bg-rose-500',
  };

  const categoryIcons = {
    repair: Scissors,
    custom: Shirt,
    remake: Sparkles,
    home: Bed,
  };

  const categoryLabels = {
    repair: '缝补类',
    custom: '定制类',
    remake: '改造类',
    home: '家纺类',
  };

  const totalServiceOrders = mockDashboard.serviceDistribution.reduce((sum, s) => sum + s.count, 0);
  const maxCommunityOrders = Math.max(...mockDashboard.communityDistribution.map((c) => c.count));
  const topCraftsmen = [...craftsmen].sort((a, b) => b.orderCount - a.orderCount).slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">数据看板</h1>
          <p className="text-gray-500 mt-1">社区缝纫服务运营数据概览</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">今日订单量</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{mockDashboard.todayOrders}</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>较昨日 +15%</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">在线手艺人</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {mockDashboard.onlineCraftsmen}/{craftsmen.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-gray-500">
                <span>在线率 {Math.round((mockDashboard.onlineCraftsmen / craftsmen.length) * 100)}%</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">平均响应时长</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {mockDashboard.avgResponseTime}<span className="text-lg font-normal ml-1">分钟</span>
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>较上周提升 2 分钟</span>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">累计订单</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{orders.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>持续增长中</span>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <h2 className="font-bold text-gray-900">各服务类型占比</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {mockDashboard.serviceDistribution.map((item) => {
                  const Icon = categoryIcons[item.category];
                  const percent = Math.round((item.count / totalServiceOrders) * 100);
                  return (
                    <div key={item.category}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg ${categoryColors[item.category]} bg-opacity-10 flex items-center justify-center`}>
                            <Icon className={`w-4 h-4 ${categoryColors[item.category].replace('bg-', 'text-')}`} />
                          </div>
                          <span className="font-medium text-gray-700">{categoryLabels[item.category]}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold text-gray-900">{item.count}</span>
                          <span className="text-sm text-gray-500 ml-2">({percent}%)</span>
                        </div>
                      </div>
                      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${categoryColors[item.category]} transition-all duration-500`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-bold text-gray-900">社区订单分布</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {mockDashboard.communityDistribution.map((item) => {
                  const percent = Math.round((item.count / maxCommunityOrders) * 100);
                  return (
                    <div key={item.community}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-700">{item.community}</span>
                        </div>
                        <span className="font-semibold text-gray-900">{item.count} 单</span>
                      </div>
                      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="font-bold text-gray-900">手艺人排行榜</h2>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">排名</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">手艺人</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">评分</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">接单量</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">好评率</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">服务区域</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {topCraftsmen.map((c, idx) => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white' :
                          idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                          idx === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-500 text-white' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {idx + 1}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={c.avatar} alt="" className="w-10 h-10 rounded-full" />
                          <div>
                            <p className="font-medium text-gray-800">{c.name}</p>
                            <p className="text-xs text-gray-500">平均响应 {c.avgResponseTime} 分钟</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <RatingStars rating={c.rating} />
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{c.orderCount}</span>
                        <span className="text-sm text-gray-500 ml-1">单</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-green-500 fill-green-500" />
                          <span className="font-semibold text-green-600">
                            {c.reviewCount > 0 ? Math.round((c.rating / 5) * 100) : 0}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{c.serviceArea.join('、')}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
