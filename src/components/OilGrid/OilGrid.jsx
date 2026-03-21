import OilCard from './OilCard';

export default function OilGrid({ oils, blend, onAdd, onRemove, onOpenModal }) {
  const blendSet = new Set(blend.map(n => n.toLowerCase()));

  return (
    <div className="oil-grid-container">
      <div className="oil-grid__count">{oils.length} oil{oils.length !== 1 ? 's' : ''}</div>
      {oils.length === 0 ? (
        <div className="oil-grid__empty">No oils match your filters.</div>
      ) : (
        <div className="oil-grid">
          {oils.map(oil => (
            <OilCard
              key={oil.name}
              oil={oil}
              inBlend={blendSet.has(oil.name.toLowerCase())}
              onAdd={onAdd}
              onRemove={onRemove}
              onOpenModal={onOpenModal}
            />
          ))}
        </div>
      )}
    </div>
  );
}
