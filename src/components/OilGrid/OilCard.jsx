import { FAMILY_EMOJI, NOTE_EMOJI } from '../../utils/constants';

export default function OilCard({ oil, inBlend, onAdd, onRemove, onOpenModal }) {
  const handleToggle = (e) => {
    e.stopPropagation();
    inBlend ? onRemove(oil.name) : onAdd(oil.name);
  };

  return (
    <div
      className={`oil-card${inBlend ? ' oil-card--selected' : ''}`}
      data-family={oil.family}
      onClick={() => onOpenModal(oil.name)}
      title={oil.name}
    >
      <div className="oil-card__header">
        <span className="oil-card__name">{oil.name}</span>
        <button
          className={`oil-card__add-btn ${inBlend ? 'oil-card__add-btn--remove' : 'oil-card__add-btn--add'}`}
          onClick={handleToggle}
          title={inBlend ? 'Remove from blend' : 'Add to blend'}
        >
          {inBlend ? '✓' : '+'}
        </button>
      </div>

      <div className="oil-card__badges">
        <span className={`badge badge--note-${oil.note.toLowerCase()}`}>{NOTE_EMOJI[oil.note]} {oil.note}</span>
        <span className="badge badge--family">{FAMILY_EMOJI[oil.family]} {oil.family}</span>
      </div>

      <div className="oil-card__intensity">
        {[1,2,3,4,5].map(i => (
          <span key={i} className={`intensity-pip${i <= oil.intensity ? ' intensity-pip--filled' : ''}`} />
        ))}
      </div>

      <div className="oil-card__tags">
        {oil.tags.slice(0, 3).map(t => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
    </div>
  );
}
