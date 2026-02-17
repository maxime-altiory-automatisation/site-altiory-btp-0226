import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import ArtisanPage from './pages/ArtisanPage';
import AccountantPage from './pages/AccountantPage';
import CooperativePage from './pages/CooperativePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="artisans" element={<ArtisanPage />} />
          <Route path="comptables" element={<AccountantPage />} />
          <Route path="cooperatives" element={<CooperativePage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;