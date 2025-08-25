import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import IssuerDashboard from './pages/IssuerDashboard';
import BondDetail from './pages/BondDetail';
import ObservationUploader from './pages/ObservationUploader';
import CouponSchedule from './pages/CouponSchedule';
import InvestorPortal from './pages/InvestorPortal';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<IssuerDashboard />} />
          <Route path="bond/:id" element={<BondDetail />} />
          <Route path="uploader" element={<ObservationUploader />} />
          <Route path="coupons/:id" element={<CouponSchedule />} />
          <Route path="investor" element={<InvestorPortal />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
