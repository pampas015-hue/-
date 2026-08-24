import React, { useState } from 'react';
import { ActiveTab, Chemical } from './types';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { ChemicalSearch } from './components/ChemicalSearch';
import { MixingWarningView } from './components/MixingWarningView';
import { UnknownSampleView } from './components/UnknownSampleView';
import { ChemicalDictionaryView } from './components/ChemicalDictionaryView';
import { SdsGuideView } from './components/SdsGuideView';
import { LabRulesView } from './components/LabRulesView';
import { ChemicalDetailModal } from './components/ChemicalDetailModal';
import { FooterNotice } from './components/FooterNotice';
import { chemicalsData } from './data/chemicals';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedChemical, setSelectedChemical] = useState<Chemical | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mixingSubstanceA, setMixingSubstanceA] = useState<string>('');

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setActiveTab('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChemical = (chemical: Chemical) => {
    setSelectedChemical(chemical);
  };

  const handleCheckMixingFromDetail = (chemicalName: string) => {
    setMixingSubstanceA(chemicalName);
    setActiveTab('mixing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-sky-200 selection:text-sky-900">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content View */}
      <main className="flex-1 pb-10">
        {activeTab === 'home' && (
          <HomeScreen
            setActiveTab={setActiveTab}
            onSearchSubmit={handleSearchSubmit}
            onSelectChemical={handleSelectChemical}
          />
        )}

        {activeTab === 'search' && (
          <ChemicalSearch
            initialQuery={searchQuery}
            onSelectChemical={handleSelectChemical}
          />
        )}

        {activeTab === 'mixing' && (
          <MixingWarningView
            initialSubstanceA={mixingSubstanceA}
          />
        )}

        {activeTab === 'unknown' && (
          <UnknownSampleView
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'dictionary' && (
          <ChemicalDictionaryView
            onSelectChemical={handleSelectChemical}
          />
        )}

        {activeTab === 'sds' && (
          <SdsGuideView
            onSelectChemical={handleSelectChemical}
          />
        )}

        {activeTab === 'rules' && (
          <LabRulesView />
        )}
      </main>

      {/* Chemical Detail Modal */}
      {selectedChemical && (
        <ChemicalDetailModal
          chemical={selectedChemical}
          onClose={() => setSelectedChemical(null)}
          onCheckMixing={handleCheckMixingFromDetail}
          setActiveTab={setActiveTab}
        />
      )}

      {/* Mandatory Bottom Safety Notice */}
      <FooterNotice />
    </div>
  );
}
