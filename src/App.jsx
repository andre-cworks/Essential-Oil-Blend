import { useState } from 'react';
import { useBlend } from './hooks/useBlend';
import { useFilters } from './hooks/useFilters';
import { getFilteredOils } from './utils/oilUtils';

import SearchBar     from './components/SearchBar/SearchBar';
import FilterBar     from './components/FilterBar/FilterBar';
import OilGrid       from './components/OilGrid/OilGrid';
import OilModal      from './components/OilModal/OilModal';
import BlendPanel    from './components/BlendPanel/BlendPanel';
import DropCalculator from './components/DropCalculator/DropCalculator';
import BlendAnalysis  from './components/BlendAnalysis/BlendAnalysis';
import SynergyPanel   from './components/SynergyPanel/SynergyPanel';
import SavedBlends    from './components/SavedBlends/SavedBlends';

export default function App() {
  const { blend, addOil, removeOil, clearBlend, loadBlend } = useBlend();
  const { filters, setFilter, clearFilters, hasMetaphysicalFilter } = useFilters();
  const [activeModal, setActiveModal] = useState(null);
  const [savedBlends, setSavedBlends] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savedBlends') || '{}');
    } catch {
      return {};
    }
  });

  const filteredOils = getFilteredOils(filters);

  // Persist savedBlends to localStorage whenever they change
  const persistSaved = (updated) => {
    setSavedBlends(updated);
    localStorage.setItem('savedBlends', JSON.stringify(updated));
  };

  const handleSave = (name) => {
    const updated = {
      ...savedBlends,
      [name]: { oils: [...blend], savedAt: Date.now() },
    };
    persistSaved(updated);
  };

  const handleLoad = (oils) => {
    loadBlend(oils);
  };

  const handleDelete = (key) => {
    const updated = { ...savedBlends };
    delete updated[key];
    persistSaved(updated);
  };

  return (
    <>
      <header className="app-header">
        <span className="app-header__logo">Essential Oil Studio</span>
        <div className="app-header__search">
          <SearchBar
            value={filters.search}
            onChange={v => setFilter('search', v)}
          />
        </div>
      </header>

      <FilterBar
        filters={filters}
        setFilter={setFilter}
        clearFilters={clearFilters}
        hasMetaphysicalFilter={hasMetaphysicalFilter}
      />

      <div className="app-main">
        <OilGrid
          oils={filteredOils}
          blend={blend}
          onAdd={addOil}
          onRemove={removeOil}
          onOpenModal={setActiveModal}
        />

        <aside className="app-sidebar">
          <BlendPanel
            blend={blend}
            onRemove={removeOil}
            onClear={clearBlend}
            onSave={handleSave}
          />
          <DropCalculator blend={blend} />
          <BlendAnalysis blend={blend} onAdd={addOil} />
          <SynergyPanel blend={blend} onAdd={addOil} />
          <SavedBlends
            blend={blend}
            savedBlends={savedBlends}
            onSave={handleSave}
            onLoad={handleLoad}
            onDelete={handleDelete}
          />
        </aside>
      </div>

      {activeModal && (
        <OilModal
          oilName={activeModal}
          blend={blend}
          onAdd={addOil}
          onRemove={removeOil}
          onClose={() => setActiveModal(null)}
          onOpenOil={setActiveModal}
        />
      )}
    </>
  );
}
