import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';
import CraftsmenList from '@/pages/CraftsmenList';
import CraftsmanDetail from '@/pages/CraftsmanDetail';
import OrdersPage from '@/pages/OrdersPage';
import OrderDetail from '@/pages/OrderDetail';
import RemakeZone from '@/pages/RemakeZone';
import CraftsmanDashboard from '@/pages/CraftsmanDashboard';
import MaterialsTools from '@/pages/MaterialsTools';
import AdminDashboard from '@/pages/AdminDashboard';
import { useAppStore } from '@/store';

function AppRoutes() {
  const currentUser = useAppStore((s) => s.currentUser);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/craftsmen" element={<CraftsmenList />} />
      <Route path="/craftsman/:id" element={<CraftsmanDetail />} />
      <Route path="/remake" element={<RemakeZone />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/orders/:id" element={<OrderDetail />} />

      <Route
        path="/craftsman/dashboard"
        element={
          currentUser?.role === 'craftsman' ? <CraftsmanDashboard /> : <Navigate to="/" />
        }
      />
      <Route
        path="/craftsman/services"
        element={
          currentUser?.role === 'craftsman' ? <CraftsmanDashboard /> : <Navigate to="/" />
        }
      />
      <Route
        path="/craftsman/materials"
        element={
          currentUser?.role === 'craftsman' ? <MaterialsTools /> : <Navigate to="/" />
        }
      />
      <Route
        path="/craftsman/orders"
        element={
          currentUser?.role === 'craftsman' ? <OrdersPage /> : <Navigate to="/" />
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          currentUser?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
        }
      />
      <Route
        path="/admin/craftsmen"
        element={
          currentUser?.role === 'admin' ? <CraftsmenList /> : <Navigate to="/" />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <AppRoutes />
      </div>
    </Router>
  );
}
