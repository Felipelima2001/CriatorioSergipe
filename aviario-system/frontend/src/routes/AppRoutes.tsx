import { useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // Mantém essa importação que está certa!
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import AvesPage from '../pages/AvesPage';
import GenealogyPage from '../pages/GenealogyPage';
import NotFoundPage from '../pages/NotFoundPage';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
      <Route path="/aves" element={<PrivateRoute><AvesPage /></PrivateRoute>} />
      <Route path="/genealogia/:id" element={<PrivateRoute><GenealogyPage /></PrivateRoute>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}