import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import TopBar from './components/TopBar';
import Header from './components/Header';
import NavigationBar from './components/NavigationBar';
import Breadcrumbs from './components/Breadcrumbs';
import Article from './components/Article';
import Sidebar from './components/Sidebar';
import AdvertiseWithUs from './components/AdvertiseWithUs';

import Webinars from './components/Webinars';
import VaccineHub from './components/VaccineHub';
import FactCheck from './components/FactCheck';
import HealthDialogues from './components/HealthDialogues';
import Registration from './components/Registration';
import Login from './components/Login';
import Footer from './components/Footer';

function HomeContent() {
  const breadcrumbPaths = ['Home', 'News', 'Health news', 'Hospital & Diagnostics', "World's Best Hospitals..."];
  return (
    <main className="container main-layout">
      <div className="main-article-wrapper">
        <Breadcrumbs paths={breadcrumbPaths} />
        <Article />
      </div>
      <Sidebar />
    </main>
  );
}

function MainLayout() {
  return (
    <>
      <TopBar />
      <Header />
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomeContent />} />
        <Route path="/advertise" element={<AdvertiseWithUs />} />
        <Route path="/webinars" element={<Webinars />} />
        <Route path="/vaccine-hub" element={<VaccineHub />} />
        <Route path="/fact-check" element={<FactCheck />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Main Layout Routes */}
          <Route path="/*" element={<MainLayout />} />

          {/* Standalone Health Dialogues Route */}
          <Route path="/health-dialogues" element={<HealthDialogues />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
