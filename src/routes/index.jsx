import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PrivateRoutes } from './PrivateRoutes';
import { AdminLayout } from '../components/AdminLayout';
import { AuthContext } from '../contexts/AuthContext';

import { Home } from '../pages/public/Home';
import { Login } from '../pages/admin/Login';

// Placeholders for components that will be migrated soon
import { Dashboard } from '../pages/admin/Dashboard';
import { ManageInstitutions } from '../pages/admin/ManageInstitutions';
import { ManageRequests } from '../pages/admin/ManageRequests';
import { ManageUsers } from '../pages/admin/ManageUsers';

export const AppRoutes = () => {
  const { signOut } = useContext(AuthContext);
  
  // Fake state to pass to layout until fully integrated
  const currentAdmin = { name: "Administrador" };
  const pendingCount = 0;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<Login />} />
        
        <Route element={<PrivateRoutes />}>
          <Route element={<AdminLayout currentAdmin={currentAdmin} pendingCount={pendingCount} onLogout={signOut} />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/institutions/*" element={<ManageInstitutions />} />
            <Route path="/admin/requests" element={<ManageRequests />} />
            <Route path="/admin/users/*" element={<ManageUsers />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};