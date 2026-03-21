import { useState } from 'react';
import { INTENTS_MAP } from '../../data/intents';
import {
  FAMILY_EMOJI,
  NOTE_EMOJI,
  ELEMENT_EMOJI,
  CHAKRA_EMOJI,
  ZODIAC_SYMBOL,
  PLANETARY_EMOJI,
  INTENT_EMOJI,
} from '../../utils/constants';

const FAMILIES = ['Citrus','Floral','Woody','Herbal','Minty','Resin','Earthy','Spicy'];
const NOTES    = ['Top','Middle','Base'];
const INTENTS  = Object.keys(INTENTS_MAP);
const ELEMENTS = ['Fire','Water','Wood','Earth','Metal'];
const CHAKRAS  = ['Root','Sacral','Solar Plexus','Heart','Throat','Third Eye','Crown'];
const ZODIACS  = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const DAYS     = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const FAMILY_OPTIONS  = FAMILIES.map(f  => ({ value: f,  label: `${FAMILY_EMOJI[f]} ${f}` }));
const NOTE_OPTIONS    = NOTES.map(n    => ({ value: n,  label: `${NOTE_EMOJI[n]} ${n}` }));
const INTENT_OPTIONS  = INTENTS.map(i  => ({ value: i,  label: `${INTENT_EMOJI[i] ?? '🌿'} ${i}` }));
const ELEMENT_OPTIONS = ELEMENTS.map(e => ({ value: e,  label: `${ELEMENT_EMOJI[e]} ${e}` }));
const CHAKRA_OPTIONS  = CHAKRAS.map(c  => ({ value: c,  label: `${CHAKRA_EMOJI[c]} ${c}` }));
const ZODIAC_OPTIONS  = ZODIACS.map(z  => ({ value: z,  label: `${ZODIAC_SYMBOL[z]} ${z}` }));
const DAY_OPTIONS     = DAYS.map(d    => ({ value: d,  label: `${PLANETARY_EMOJI[d]} ${d}` }));

export default function FilterBar({ filters, setFilter, clearFilters, hasMetaphysicalFilter }) {
  const [metaOpen, setMetaOpen] = useState(false);
  const anyFilter = Object.values(filters).some(Boolean);

  return (
    <div className="filter-bar">
      <div className="filter-bar__primary">
        <span className="filter-bar__label">Filter</span>

        <Select label="🌿 Family"  value={filters.family} onChange={v => setFilter('family', v)} options={FAMILY_OPTIONS} />
        <Select label="🎵 Note"    value={filters.note}   onChange={v => setFilter('note', v)}   options={NOTE_OPTIONS} />
        <Select label="🌱 Intent"  value={filters.intent} onChange={v => setFilter('intent', v)} options={INTENT_OPTIONS} />

        <button
          className={`meta-toggle-btn${metaOpen || hasMetaphysicalFilter ? ' is-active' : ''}`}
          onClick={() => setMetaOpen(v => !v)}
          title="Metaphysical filters"
        >
          {hasMetaphysicalFilter && <span className="meta-toggle-btn__dot" />}
          🔮 Metaphysical {metaOpen ? '▲' : '▼'}
        </button>

        {anyFilter && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            ✕ Clear all
          </button>
        )}
      </div>

      <div className={`filter-bar__metaphysical${metaOpen ? ' is-open' : ''}`}>
        <div className="filter-bar__meta-row">
          <Select label="🔥 Element"       value={filters.element}      onChange={v => setFilter('element', v)}      options={ELEMENT_OPTIONS} />
          <Select label="🔴 Chakra"        value={filters.chakra}       onChange={v => setFilter('chakra', v)}       options={CHAKRA_OPTIONS} />
          <Select label="♈ Zodiac"        value={filters.zodiac}       onChange={v => setFilter('zodiac', v)}       options={ZODIAC_OPTIONS} />
          <Select label="☀️ Planetary Day" value={filters.planetaryDay} onChange={v => setFilter('planetaryDay', v)} options={DAY_OPTIONS} />
        </div>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
