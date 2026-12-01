import React, { useState } from 'react';
import TelemetryHUD from './components/TelemetryHUD';
import Header from './components/Header';
import Hero from './components/Hero';
import LoretoGallery from './components/LoretoGallery';
import MultidimensionalPoverty from './components/MultidimensionalPoverty';
import ReliableSources from './components/ReliableSources';
import CondorcanquiCase from './components/CondorcanquiCase';
import KnowYourRights from './components/KnowYourRights';
import InequalityMap from './components/InequalityMap';
import StoriesSection from './components/StoriesSection';
import HelpCenter from './components/HelpCenter';
import ProposalsSection from './components/ProposalsSection';
import YouthRegistry from './components/YouthRegistry';
import Footer from './components/Footer';
import IndigenousGirlCursor from './components/IndigenousGirlCursor';
import './App.css';
import './beauvoir.css';

function App() {
  const [themeMode, setThemeMode] = useState('dark'); // 'dark' | 'light'

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`app-layout beauvoir-theme beauvoir-${themeMode}`} data-beauvoir-mode={themeMode}>
      {/* Beauvoir Studio Chapter Rail, Style Shifter & River Audio */}
      <TelemetryHUD themeMode={themeMode} onToggleTheme={toggleTheme} />

      {/* Interactive Indigenous Girl Cursor & Scroll-to-Top Arrow */}
      <IndigenousGirlCursor />

      {/* Top Header with navigation & emergency links */}
      <Header />

      {/* Main Content */}
      <main>
        {/* 01. Hero Banner with Real Loreto Photography */}
        <Hero />

        {/* 02. Horizontal Scrolling Real Documentary Gallery (Beauvoir Style) */}
        <LoretoGallery />

        {/* 03. Multidimensional Poverty in Loreto + Interactive Gap Simulator */}
        <MultidimensionalPoverty />

        {/* 04. Fuentes Oficiales Confiables */}
        <ReliableSources />

        {/* 05. Emblematic Case: Condorcanqui & Datem del Marañón */}
        <CondorcanquiCase />

        {/* 06. Conoce tus Derechos */}
        <KnowYourRights />

        {/* 07. Interactive River Map & Provincial Observatory */}
        <InequalityMap />

        {/* 08. Historias que Necesitan ser Escuchadas */}
        <StoriesSection />

        {/* 09. Dónde Puedo Recibir Ayuda */}
        <HelpCenter />

        {/* 10. Propuestas para una Amazonía con Derechos */}
        <ProposalsSection />

        {/* 11. Registro de Organizaciones Juveniles y Voluntariados de Loreto */}
        <YouthRegistry />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
