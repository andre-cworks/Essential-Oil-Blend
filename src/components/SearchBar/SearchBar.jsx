import { useState, useRef, useEffect, useCallback } from 'react';
import { OILS } from '../../data/oils';
import { SYMPTOM_MAP } from '../../data/symptoms';
import { INTENTS_MAP } from '../../data/intents';

const SYMPTOM_KEYS = Object.keys(SYMPTOM_MAP);
const INTENT_KEYS = Object.keys(INTENTS_MAP);

export default function SearchBar({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const timerRef = useRef(null);

  // Debounced update
  const handleChange = (e) => {
    const v = e.target.value;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(v), 150);
    // Show dropdown immediately
    if (v) setOpen(true); else setOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const query = (value || '').toLowerCase().trim();

  const matchedSymptoms = query
    ? SYMPTOM_KEYS.filter(k => k.includes(query)).slice(0, 5)
    : [];
  const matchedIntents = query
    ? INTENT_KEYS.filter(k => k.includes(query) && !matchedSymptoms.includes(k)).slice(0, 3)
    : [];
  const matchedOils = query
    ? OILS.filter(o =>
        o.name.toLowerCase().includes(query) ||
        o.tags.some(t => t.includes(query))
      ).slice(0, 6)
    : [];

  const hasResults = matchedSymptoms.length || matchedIntents.length || matchedOils.length;

  const select = (val) => {
    onChange(val);
    setOpen(false);
  };

  return (
    <div className="search-bar" ref={wrapRef}>
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search oils, symptoms, intents…"
        defaultValue={value}
        onChange={handleChange}
        onFocus={() => { if (query) setOpen(true); }}
      />
      {open && hasResults && (
        <div className="search-bar__dropdown">
          {matchedSymptoms.length > 0 && (
            <>
              <div className="search-bar__section-label">Symptoms</div>
              {matchedSymptoms.map(k => (
                <div key={k} className="search-bar__item" onMouseDown={() => select(k)}>
                  <span>🌿</span> {k}
                </div>
              ))}
            </>
          )}
          {matchedIntents.length > 0 && (
            <>
              <div className="search-bar__section-label">Intents</div>
              {matchedIntents.map(k => (
                <div key={k} className="search-bar__item" onMouseDown={() => select(k)}>
                  <span>✨</span> {k}
                </div>
              ))}
            </>
          )}
          {matchedOils.length > 0 && (
            <>
              <div className="search-bar__section-label">Oils</div>
              {matchedOils.map(o => (
                <div key={o.name} className="search-bar__item" onMouseDown={() => select(o.name)}>
                  <span>💧</span> {o.name}
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
