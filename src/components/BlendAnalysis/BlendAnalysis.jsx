import { analyzeBlend } from '../../utils/analysis';

const NOTE_COLORS = { Top: '#e8c84a', Middle: '#c47fa0', Base: '#8b5e3c' };

export default function BlendAnalysis({ blend, onAdd }) {
  if (!blend.length) return null;

  const { noteBalance, intensityScore, intensityLabel, alerts } = analyzeBlend(blend);
  const blendSet = new Set(blend.map(n => n.toLowerCase()));

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__title">Blend Analysis</span>
      </div>
      <div className="panel__body">
        {/* Note balance bar */}
        <div className="analysis__note-bar">
          {['Top','Middle','Base'].map(note => (
            noteBalance[note] > 0 && (
              <div
                key={note}
                className={`analysis__note-segment analysis__note-segment--${note.toLowerCase()}`}
                style={{ width: `${noteBalance[note]}%` }}
                title={`${note}: ${noteBalance[note]}%`}
              />
            )
          ))}
        </div>

        <div className="analysis__note-labels">
          {['Top','Middle','Base'].map(note => (
            <span key={note} className="analysis__note-label">
              <span className="analysis__note-dot" style={{ background: NOTE_COLORS[note] }} />
              {note} {noteBalance[note]}%
            </span>
          ))}
        </div>

        {/* Intensity */}
        <div className="analysis__intensity">
          <div className="analysis__intensity-label">
            <span>Intensity</span>
            <span>{intensityScore}/5 — {intensityLabel}</span>
          </div>
          <div className="analysis__intensity-bar-wrap">
            <div
              className="analysis__intensity-bar"
              style={{ width: `${(intensityScore / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Smart alerts */}
        {alerts.map((alert, i) => (
          <div key={i} className={`analysis__alert analysis__alert--${alert.type}`}>
            <div className="analysis__alert-msg">{alert.message}</div>
            {alert.suggestions.length > 0 && (
              <div className="analysis__suggestions">
                {alert.suggestions.map(name => {
                  const added = blendSet.has(name.toLowerCase());
                  return (
                    <button
                      key={name}
                      className={`suggestion-chip ${added ? 'suggestion-chip--added' : 'suggestion-chip--add'}`}
                      onClick={() => !added && onAdd(name)}
                      disabled={added}
                    >
                      {added ? '✓' : '+'} {name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
