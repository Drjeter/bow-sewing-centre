
import React from 'react';
import { HashRouter, Navigate, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import UniformsLayout from './components/uniforms/UniformsLayout';
import UniformsHome from './components/uniforms/UniformsHome';
import UniformsEnquiry from './components/uniforms/UniformsEnquiry';
import ServicesLayout from './components/services/ServicesLayout';
import ServicesHome from './components/services/ServicesHome';
import ServicesList from './components/services/ServicesList';
import ServicesContact from './components/services/ServicesContact';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Uniforms Mini-Site Routes */}
        <Route path="/uniforms" element={<UniformsLayout />}>
          <Route index element={<UniformsHome />} />
          <Route path="enquire" element={<UniformsEnquiry />} />
          {/* Catalogue hidden until the shop supplies real schools, items and prices */}
          <Route path="schools/*" element={<Navigate to="/uniforms/enquire" replace />} />
        </Route>

        {/* Services Mini-Site Routes */}
        <Route path="/services" element={<ServicesLayout />}>
          <Route index element={<ServicesHome />} />
          <Route path="list" element={<ServicesList />} />
          {/* Gallery hidden until the shop supplies real photos */}
          <Route path="gallery" element={<Navigate to="/services" replace />} />
          <Route path="contact" element={<ServicesContact />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
