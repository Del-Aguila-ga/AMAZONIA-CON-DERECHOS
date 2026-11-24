import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MultidimensionalPoverty from './components/MultidimensionalPoverty';
import CondorcanquiCase from './components/CondorcanquiCase';
import KnowYourRights from './components/KnowYourRights';
import InequalityMap from './components/InequalityMap';
import StoriesSection from './components/StoriesSection';
import HelpCenter from './components/HelpCenter';
import ProposalsSection from './components/ProposalsSection';
import YouthRegistry from './components/YouthRegistry';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Quick safety escape function
  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  return (
    <div className="app-layout">
      {/* Top Header with navigation & emergency links */}
      <Header onQuickExit={handleQuickExit} />

      {/* Main Content */}
      <main>
        {/* Hero Banner with core impact message */}
        <Hero />

        {/* 1. Multidimensional Poverty in Loreto (Beyond monetary poverty) */}
        <MultidimensionalPoverty />

        {/* 2. Key Emblematic Case: Condorcanqui (Awajun & Wampis girls, HIV, education) */}
        <CondorcanquiCase />

        {/* 3. Conoce tus Derechos (Human rights & legal protocols) */}
        <KnowYourRights />

        {/* 4. Mapa de Desigualdades Amazónicas (Loreto + Condorcanqui dashboard) */}
        <InequalityMap />

        {/* 5. Historias que Necesitan ser Escuchadas (Testimonies & Dignity) */}
        <StoriesSection />

        {/* 6. Dónde Puedo Recibir Ayuda (Emergency hotlines & centers directory) */}
        <HelpCenter />

        {/* 7. Propuestas para una Amazonía con Derechos (Structural solutions & citizen endorsement) */}
        <ProposalsSection />

        {/* 8. Registro de Organizaciones Juveniles y Voluntariados (The ultimate key tool) */}
        <YouthRegistry />
      </main>

      {/* Footer */}
      <Footer onQuickExit={handleQuickExit} />
    </div>
  );
}

export default App;
