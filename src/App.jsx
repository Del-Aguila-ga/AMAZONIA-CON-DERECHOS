import React, { useState } from 'react';
import { CmsProvider, useCms } from './context/CmsContext';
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
import SolidarityActivities from './components/SolidarityActivities';
import YouthRegistry from './components/YouthRegistry';
import Footer from './components/Footer';
import IndigenousGirlCursor from './components/IndigenousGirlCursor';
import CmsPortalModal from './components/CmsPortalModal';
import './App.css';
import './beauvoir.css';

function AppShell() {
  const [themeMode, setThemeMode] = useState('dark'); // 'dark' | 'light'
  const { siteConfig } = useCms();
  const vis = siteConfig.visibleSections || {};

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`app-layout beauvoir-theme beauvoir-${themeMode}`} data-beauvoir-mode={themeMode}>
      {/* Top Progress Bar & Style Shifter */}
      <TelemetryHUD themeMode={themeMode} onToggleTheme={toggleTheme} />

      {/* Interactive Indigenous Girl Cursor & Scroll-to-Top Arrow */}
      <IndigenousGirlCursor />

      {/* Top Header with navigation & emergency links */}
      <Header />

      {/* Optional Global Admin Announcement Banner */}
      {siteConfig.announcementEnabled && siteConfig.announcementText && (
        <div className="cms-global-announcement" role="status">
          <div className="container">
            <strong>📢 Aviso Oficial Red Loreto:</strong> {siteConfig.announcementText}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        {/* 01. Hero Banner with Real Loreto Photography */}
        <Hero />

        {/* 02. Horizontal Scrolling Real Documentary Gallery */}
        {vis.galeria !== false && <LoretoGallery />}

        {/* 03. Multidimensional Poverty in Loreto + Interactive Gap Simulator */}
        {vis.pobreza !== false && <MultidimensionalPoverty />}

        {/* 04. Fuentes Oficiales Confiables */}
        {vis.fuentes !== false && <ReliableSources />}

        {/* 05. Emblematic Case: Condorcanqui & Datem del Marañón */}
        {vis.condorcanqui !== false && <CondorcanquiCase />}

        {/* 06. Conoce tus Derechos */}
        {vis.derechos !== false && <KnowYourRights />}

        {/* 07. Interactive River Map & Provincial Observatory */}
        {vis.mapa !== false && <InequalityMap />}

        {/* 08. Historias que Necesitan ser Escuchadas */}
        {vis.historias !== false && <StoriesSection />}

        {/* 09. Dónde Puedo Recibir Ayuda */}
        {vis.ayuda !== false && <HelpCenter />}

        {/* 10. Propuestas para una Amazonía con Derechos */}
        {vis.propuestas !== false && <ProposalsSection />}

        {/* 11. Actividades Solidarias Abiertas (CMS Coordinadores -> Ciudadanos) */}
        {vis.actividades !== false && <SolidarityActivities />}

        {/* 12. Registro de Organizaciones Juveniles y Voluntariados de Loreto */}
        {vis.voluntariado !== false && <YouthRegistry />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Role-based CMS Floating Modal (Admin & Coordinators) */}
      <CmsPortalModal />
    </div>
  );
}

function App() {
  return (
    <CmsProvider>
      <AppShell />
    </CmsProvider>
  );
}

export default App;
