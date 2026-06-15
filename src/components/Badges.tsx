import { cn } from '@/lib/utils';
import type { OrderStatus, ServiceCategory, DeliveryMethod } from '@/types';

export function StatusBadge({ status }: { status: OrderStatus }) {
  const configs: Record<OrderStatus, { label: string; className: string }> = {
    pending: { label: '待接单', className: 'bg-yellow-100 text-yellow-800' },
    accepted: { label: '已接单', className: 'bg-blue-100 text-blue-800' },
    repairing: { label: '修补中', className: 'bg-purple-100 text-purple-800' },
    checking: { label: '待验收', className: 'bg-orange-100 text-orange-800' },
    completed: { label: '已完成', className: 'bg-green-100 text-green-800' },
    cancelled: { label: '已取消', className: 'bg-gray-100 text-gray-600' },
  };
  const config = configs[status];
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', config.className)}>
      {config.label}
    </span>
  );
}

export function CategoryBadge({ category }: { category: ServiceCategory }) {
  const configs: Record<ServiceCategory, { label: string; className: string }> = {
    repair: { label: '缝补类', className: 'bg-amber-100 text-amber-800' },
    custom: { label: '定制类', className: 'bg-indigo-100 text-indigo-800' },
    remake: { label: '改造类', className: 'bg-emerald-100 text-emerald-800' },
    home: { label: '家纺类', className: 'bg-rose-100 text-rose-800' },
  };
  const config = configs[category];
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', config.className)}>
      {config.label}
    </span>
  );
}

export function DeliveryBadge({ method }: { method: DeliveryMethod }) {
  const configs: Record<DeliveryMethod, { label: string; className: string }> = {
    pickup: { label: '上门取送', className: 'bg-blue-100 text-blue-800' },
    self: { label: '自行送达', className: 'bg-gray-100 text-gray-700' },
    transfer: { label: '中转点交付', className: 'bg-teal-100 text-teal-800' },
  };
  const config = configs[method];
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', config.className)}>
      {config.label}
    </span>
  );
}

export function RatingStars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={cn(sizeClass, star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-300')}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
    </div>
  );
}
