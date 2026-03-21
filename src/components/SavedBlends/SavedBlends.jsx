import { useState } from 'react';

export default function SavedBlends({ blend, savedBlends, onSave, onLoad, onDelete }) {
  const [name, setName] = useState('');

  const entries = Object.entries(savedBlends);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed || !blend.length) return;
    onSave(trimmed);
    setName('');
  };

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__title">Saved Blends ({entries.length})</span>
      </div>
      <div className="panel__body">
        {blend.length > 0 && (
          <div className="saved-blends__save-row">
            <input
              type="text"
              className="saved-blends__name-input"
              placeholder="Blend name…"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSave(); }}
            />
            <button
              className="btn btn--primary btn--sm"
              onClick={handleSave}
              disabled={!name.trim()}
            >
              Save
            </button>
          </div>
        )}

        {entries.length === 0 ? (
          <div className="blend-panel__empty">No saved blends yet</div>
        ) : (
          entries.map(([key, data]) => (
            <div key={key} className="saved-blend-item">
              <div className="saved-blend-item__info">
                <div className="saved-blend-item__name">{key}</div>
                <div className="saved-blend-item__meta">
                  {data.oils.length} oil{data.oils.length !== 1 ? 's' : ''}
                  {data.savedAt ? ` · ${new Date(data.savedAt).toLocaleDateString()}` : ''}
                </div>
              </div>
              <button className="btn btn--ghost btn--sm" onClick={() => onLoad(data.oils)}>Load</button>
              <button className="btn btn--danger btn--sm" onClick={() => onDelete(key)}>✕</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
