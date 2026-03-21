import { getSynergySuggestions } from '../../utils/analysis';

export default function SynergyPanel({ blend, onAdd }) {
  if (!blend.length) return null;

  const suggestions = getSynergySuggestions(blend);
  if (!suggestions.length) return null;

  const blendSet = new Set(blend.map(n => n.toLowerCase()));

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__title">Synergy Suggestions</span>
      </div>
      <div className="panel__body">
        <div className="synergy__chips">
          {suggestions.map(({ name, count, pairedWith }) => {
            const inBlend = blendSet.has(name.toLowerCase());
            return (
              <button
                key={name}
                className="synergy-chip"
                onClick={() => !inBlend && onAdd(name)}
                title={`Pairs with: ${pairedWith.join(', ')}`}
                disabled={inBlend}
                style={inBlend ? { opacity: 0.5, cursor: 'default' } : undefined}
              >
                {inBlend ? '✓' : '+'} {name}
                <span className="synergy-chip__count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
