import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MultidimensionalPoverty from './components/MultidimensionalPoverty';
import CondorcanquiCase from './components/CondorcanquiCase';
import AmazonGame from './components/AmazonGame';
import KnowYourRights from './components/KnowYourRights';
import InequalityMap from './components/InequalityMap';
import StoriesSection from './components/StoriesSection';
import HelpCenter from './components/HelpCenter';
import ProposalsSection from './components/ProposalsSection';
import YouthRegistry from './components/YouthRegistry';
import Footer from './components/Footer';
import IndigenousGirlCursor from './components/IndigenousGirlCursor';
import GlitterRain from './components/GlitterRain';
import './App.css';

function App() {
  // Quick safety escape function
  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  return (
    <div className="app-layout">
      {/* Falling Glitter / Brillantina Effect */}
      <GlitterRain />

      {/* Interactive Indigenous Girl Cursor with trail & toggle */}
      <IndigenousGirlCursor />

      {/* Top Header with navigation & emergency links */}
      <Header onQuickExit={handleQuickExit} />

      {/* Main Content */}
      <main>
        {/* Hero Banner with core impact message (Loreto Region) */}
        <Hero />

        {/* 1. Multidimensional Poverty in Loreto (Beyond monetary poverty) */}
        <MultidimensionalPoverty />

        {/* 2. Key Emblematic Example: Condorcanqui (Awajun & Wampis girls, HIV, education) */}
        <CondorcanquiCase />

        {/* 3. Interactive Minigame: River Defense Mission (Controlled by Mouse / Indigenous Girl) */}
        <AmazonGame />

        {/* 4. Conoce tus Derechos (Human rights & legal protocols) */}
        <KnowYourRights />

        {/* 5. Mapa de Desigualdades Amazónicas (Focus on Loreto's 8 Provinces) */}
        <InequalityMap />

        {/* 6. Historias que Necesitan ser Escuchadas (Testimonies & Dignity) */}
        <StoriesSection />

        {/* 7. Dónde Puedo Recibir Ayuda (Emergency hotlines & centers directory) */}
        <HelpCenter />

        {/* 8. Propuestas para una Amazonía con Derechos (Structural solutions & citizen endorsement) */}
        <ProposalsSection />

        {/* 9. Registro de Organizaciones Juveniles y Voluntariados de Loreto */}
        <YouthRegistry />
      </main>

      {/* Footer */}
      <Footer onQuickExit={handleQuickExit} />
    </div>
  );
}

export default App;
