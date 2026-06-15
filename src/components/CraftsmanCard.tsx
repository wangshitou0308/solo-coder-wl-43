import Card, { CardBody } from './Card';
import { RatingStars, CategoryBadge } from './Badges';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import type { Craftsman } from '@/types';
import { Link } from 'react-router-dom';

interface CraftsmanCardProps {
  craftsman: Craftsman;
}

export default function CraftsmanCard({ craftsman }: CraftsmanCardProps) {

  return (
    <Card hover className="h-full">
      <CardBody className="p-5">
        <div className="flex items-start gap-4">
          <div className="relative">
            <img
              src={craftsman.avatar}
              alt={craftsman.name}
              className="w-16 h-16 rounded-full border-2 border-amber-200"
            />
            <span
              className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                craftsman.online ? 'bg-green-500' : 'bg-gray-400'
              }`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 truncate">{craftsman.name}</h3>
              {craftsman.online ? (
                <span className="text-xs text-green-600 font-medium">在线</span>
              ) : (
                <span className="text-xs text-gray-400">离线</span>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <RatingStars rating={craftsman.rating} />
              <span className="text-xs text-gray-500">({craftsman.reviewCount}评价)</span>
            </div>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{craftsman.bio}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {craftsman.specialty.map((s) => (
            <CategoryBadge key={s} category={s} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="truncate">{craftsman.serviceArea.slice(0, 2).join('、')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>平均响应{craftsman.avgResponseTime}分钟</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <MessageCircle className="w-4 h-4 text-gray-400" />
            <span>{craftsman.orderCount}单</span>
          </div>
        </div>

        {craftsman.services.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-50">
            <p className="text-xs text-gray-500 mb-2">热门服务</p>
            <div className="flex flex-wrap gap-2">
              {craftsman.services.slice(0, 3).map((s) => (
                <div key={s.id} className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
                  <span className="text-sm text-gray-700">{s.name}</span>
                  <span className="text-sm font-medium text-amber-600">¥{s.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <Link to={`/craftsman/${craftsman.id}`} className="block mt-4">
          <button className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all">
            查看详情 / 下单
          </button>
        </Link>
      </CardBody>
    </Card>
  );
}
