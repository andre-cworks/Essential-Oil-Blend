import { useEffect } from 'react';
import { findOil } from '../../utils/oilUtils';
import { OILS } from '../../data/oils';
import {
  FAMILY_EMOJI,
  NOTE_EMOJI,
  ELEMENT_EMOJI,
  CHAKRA_EMOJI,
  CHAKRA_CLASS,
  ZODIAC_SYMBOL,
  PLANETARY_EMOJI,
} from '../../utils/constants';

export default function OilModal({ oilName, blend, onAdd, onRemove, onClose, onOpenOil }) {
  const oil = findOil(oilName);
  const blendSet = new Set(blend.map(n => n.toLowerCase()));
  const inBlend = oil && blendSet.has(oil.name.toLowerCase());

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!oil) return null;

  const isOilInDB = (name) => !!OILS.find(o => o.name.toLowerCase() === name.toLowerCase());

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title-block">
            <div className="modal__name">{oil.name}</div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              <span className={`badge badge--note-${oil.note.toLowerCase()}`}>
                {NOTE_EMOJI[oil.note]} {oil.note} note
              </span>
              <span className="badge badge--family">
                {FAMILY_EMOJI[oil.family]} {oil.family}
              </span>
              <span className="badge badge--family" style={{ background: '#f0ebe0' }}>
                {'●'.repeat(oil.intensity)}{'○'.repeat(5 - oil.intensity)} {oil.intensity}/5
              </span>
            </div>
          </div>
          <button className="modal__close" onClick={onClose} title="Close">✕</button>
        </div>

        <div className="modal__body">
          {oil.benefits && (
            <Section title="💚 Benefits">
              <p className="modal__section-text">{oil.benefits}</p>
            </Section>
          )}
          {oil.psyche && (
            <Section title="🧠 Psychological Effects">
              <p className="modal__section-text">{oil.psyche}</p>
            </Section>
          )}
          {oil.metaphysical && (
            <Section title="✨ Metaphysical Properties">
              <p className="modal__section-text">{oil.metaphysical}</p>
            </Section>
          )}
          {oil.system && (
            <Section title="🫀 Body Systems">
              <p className="modal__section-text">{oil.system}</p>
            </Section>
          )}
          {oil.chakras?.length > 0 && (
            <Section title="🔮 Chakras">
              <div className="modal__chips">
                {oil.chakras.map(c => (
                  <span key={c} className={`badge ${CHAKRA_CLASS[c] || 'badge--family'}`}>
                    {CHAKRA_EMOJI[c]} {c}
                  </span>
                ))}
              </div>
            </Section>
          )}
          {(oil.element || oil.zodiac?.length > 0 || oil.planetaryDays?.length > 0) && (
            <Section title="🌌 Cosmic Correspondences">
              <div className="modal__chips">
                {oil.element && (
                  <span className="badge badge--family">
                    {ELEMENT_EMOJI[oil.element]} {oil.element}
                  </span>
                )}
                {oil.zodiac?.map(z => (
                  <span key={z} className="badge badge--note-middle">
                    {ZODIAC_SYMBOL[z]} {z}
                  </span>
                ))}
                {oil.planetaryDays?.map(d => (
                  <span key={d} className="badge badge--note-top">
                    {PLANETARY_EMOJI[d]} {d}
                  </span>
                ))}
              </div>
            </Section>
          )}
          {oil.blendsWith?.length > 0 && (
            <Section title="💧 Blends Well With">
              <div className="modal__chips">
                {oil.blendsWith.map(name => {
                  const inDB = isOilInDB(name);
                  const isInBlend = blendSet.has(name.toLowerCase());
                  return (
                    <button
                      key={name}
                      className={`modal-blend-chip ${
                        !inDB ? 'modal-blend-chip--unavailable' :
                        isInBlend ? 'modal-blend-chip--in' : 'modal-blend-chip--add'
                      }`}
                      disabled={!inDB}
                      onClick={() => {
                        if (!inDB) return;
                        isInBlend ? onRemove(name) : onAdd(name);
                      }}
                      title={!inDB ? 'Not in current database' : undefined}
                    >
                      {isInBlend ? '✓' : '+'} {name}
                    </button>
                  );
                })}
              </div>
            </Section>
          )}
        </div>

        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onClose}>Close</button>
          <button
            className={`btn ${inBlend ? 'btn--danger' : 'btn--primary'}`}
            onClick={() => inBlend ? onRemove(oil.name) : onAdd(oil.name)}
          >
            {inBlend ? 'Remove from blend' : 'Add to blend'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="modal__section">
      <div className="modal__section-title">{title}</div>
      {children}
    </div>
  );
}
