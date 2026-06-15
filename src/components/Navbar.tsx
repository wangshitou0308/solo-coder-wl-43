import { Link, useLocation } from 'react-router-dom';
import { Scissors, Home, Users, ShoppingBag, Sparkles, LayoutDashboard, User, Settings } from 'lucide-react';
import { useAppStore } from '@/store';
import { useState } from 'react';
import type { UserRole } from '@/types';

export default function Navbar() {
  const location = useLocation();
  const currentUser = useAppStore((s) => s.currentUser);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);

  const roleLabels: Record<UserRole, string> = {
    resident: '居民',
    craftsman: '手艺人',
    admin: '管理员',
  };

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/craftsmen', label: '手艺人', icon: Users },
    { path: '/remake', label: '旧衣改造', icon: Sparkles },
    { path: '/orders', label: '我的订单', icon: ShoppingBag },
  ];

  const craftsmanNavItems = [
    { path: '/craftsman/dashboard', label: '工作台', icon: LayoutDashboard },
    { path: '/craftsman/services', label: '服务管理', icon: Scissors },
    { path: '/craftsman/materials', label: '物料工具', icon: Settings },
    { path: '/craftsman/orders', label: '订单管理', icon: ShoppingBag },
  ];

  const adminNavItems = [
    { path: '/admin/dashboard', label: '数据看板', icon: LayoutDashboard },
    { path: '/admin/craftsmen', label: '手艺人管理', icon: Users },
  ];

  const getNavItems = () => {
    if (currentUser?.role === 'craftsman') return craftsmanNavItems;
    if (currentUser?.role === 'admin') return adminNavItems;
    return navItems;
  };

  const switchRole = (role: UserRole) => {
    if (role === 'admin') {
      setCurrentUser({
        id: 'admin1',
        name: '社区管理员',
        phone: '130****0000',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
        role: 'admin',
        community: '阳光社区',
      });
    } else if (role === 'craftsman') {
      const craftsmen = useAppStore.getState().craftsmen;
      setCurrentUser(craftsmen[0] || null);
    } else {
      const users = useAppStore.getState().users;
      setCurrentUser(users[0] || null);
    }
    setShowRoleSwitch(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
              <Scissors className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">缝补小站</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {getNavItems().map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-amber-50 text-amber-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="relative flex items-center space-x-3">
            <div className="relative">
              <button
                onClick={() => setShowRoleSwitch(!showRoleSwitch)}
                className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-gray-100 transition"
              >
                <img
                  src={currentUser?.avatar}
                  alt={currentUser?.name}
                  className="w-8 h-8 rounded-full border-2 border-amber-200"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-gray-800">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500">{roleLabels[currentUser?.role || 'resident']}</p>
                </div>
              </button>
              {showRoleSwitch && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                  <button
                    onClick={() => switchRole('resident')}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <User className="w-4 h-4 text-gray-500" />
                    <span>居民视角</span>
                  </button>
                  <button
                    onClick={() => switchRole('craftsman')}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <Scissors className="w-4 h-4 text-amber-600" />
                    <span>手艺人视角</span>
                  </button>
                  <button
                    onClick={() => switchRole('admin')}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <LayoutDashboard className="w-4 h-4 text-blue-600" />
                    <span>管理员视角</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="md:hidden flex overflow-x-auto pb-3 space-x-1">
          {getNavItems().map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-50 text-amber-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
