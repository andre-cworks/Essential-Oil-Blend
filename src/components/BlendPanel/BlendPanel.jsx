import { findOil } from '../../utils/oilUtils';

const NOTE_COLORS = { Top: '#e8c84a', Middle: '#c47fa0', Base: '#8b5e3c' };

export default function BlendPanel({ blend, onRemove, onClear, onSave }) {
  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__title">Current Blend ({blend.length})</span>
      </div>
      <div className="panel__body">
        {blend.length === 0 ? (
          <div className="blend-panel__empty">Add oils to start building your blend</div>
        ) : (
          <ul className="blend-panel__list">
            {blend.map(name => (
              <BlendItem key={name} name={name} onRemove={onRemove} />
            ))}
          </ul>
        )}
        {blend.length > 0 && (
          <div className="blend-panel__actions">
            <button className="btn btn--ghost btn--sm" onClick={onSave}>Save blend</button>
            <button className="btn btn--danger btn--sm" onClick={onClear}>Clear all</button>
          </div>
        )}
      </div>
    </div>
  );
}

function BlendItem({ name, onRemove }) {
  const oil = findOil(name);
  const color = oil ? (NOTE_COLORS[oil.note] || '#8a7c68') : '#8a7c68';

  return (
    <li className="blend-item">
      <span className="blend-item__dot" style={{ background: color }} />
      <span className="blend-item__name">{name}</span>
      <button className="blend-item__remove" onClick={() => onRemove(name)} title="Remove">×</button>
    </li>
  );
}
