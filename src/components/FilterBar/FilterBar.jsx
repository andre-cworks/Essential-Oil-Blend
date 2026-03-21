import { useState } from 'react';
import { INTENTS_MAP } from '../../data/intents';

const FAMILIES   = ['Citrus','Floral','Woody','Herbal','Minty','Resin','Earthy','Spicy'];
const NOTES      = ['Top','Middle','Base'];
const INTENTS    = Object.keys(INTENTS_MAP);
const ELEMENTS   = ['Fire','Water','Wood','Earth','Metal'];
const CHAKRAS    = ['Root','Sacral','Solar Plexus','Heart','Throat','Third Eye','Crown'];
const ZODIACS    = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const DAYS       = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

export default function FilterBar({ filters, setFilter, clearFilters, hasMetaphysicalFilter }) {
  const [metaOpen, setMetaOpen] = useState(false);

  const anyFilter = Object.values(filters).some(Boolean);

  return (
    <div className="filter-bar">
      <div className="filter-bar__primary">
        <span className="filter-bar__label">Filter</span>

        <Select label="Family"  value={filters.family}      onChange={v => setFilter('family', v)}      options={FAMILIES} />
        <Select label="Note"    value={filters.note}        onChange={v => setFilter('note', v)}        options={NOTES} />
        <Select label="Intent"  value={filters.intent}      onChange={v => setFilter('intent', v)}      options={INTENTS} />

        <button
          className={`meta-toggle-btn${metaOpen || hasMetaphysicalFilter ? ' is-active' : ''}`}
          onClick={() => setMetaOpen(v => !v)}
          title="Metaphysical filters"
        >
          {hasMetaphysicalFilter && <span className="meta-toggle-btn__dot" />}
          Metaphysical {metaOpen ? '▲' : '▼'}
        </button>

        {anyFilter && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear all
          </button>
        )}
      </div>

      <div className={`filter-bar__metaphysical${metaOpen ? ' is-open' : ''}`}>
        <div className="filter-bar__meta-row">
          <Select label="Element"      value={filters.element}      onChange={v => setFilter('element', v)}      options={ELEMENTS} />
          <Select label="Chakra"       value={filters.chakra}       onChange={v => setFilter('chakra', v)}       options={CHAKRAS} />
          <Select label="Zodiac"       value={filters.zodiac}       onChange={v => setFilter('zodiac', v)}       options={ZODIACS} />
          <Select label="Planetary Day" value={filters.planetaryDay} onChange={v => setFilter('planetaryDay', v)} options={DAYS} />
        </div>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
