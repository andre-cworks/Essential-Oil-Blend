import { useState } from 'react';
import { calculateDrops } from '../../utils/dropCalc';

const BOTTLE_SIZES = [5, 10, 15, 30, 60, 100];
const NOTE_COLORS  = { Top: '#e8c84a', Middle: '#c47fa0', Base: '#8b5e3c' };

export default function DropCalculator({ blend }) {
  const [bottleMl, setBottleMl] = useState(10);

  if (!blend.length) return null;

  const rows = calculateDrops(blend, bottleMl);
  const total = rows.reduce((s, r) => s + r.drops, 0);

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__title">Drop Calculator</span>
      </div>
      <div className="panel__body">
        <div className="drop-calc__controls">
          <label htmlFor="bottle-size">Bottle size</label>
          <select
            id="bottle-size"
            value={bottleMl}
            onChange={e => setBottleMl(Number(e.target.value))}
          >
            {BOTTLE_SIZES.map(ml => (
              <option key={ml} value={ml}>{ml} ml</option>
            ))}
          </select>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
            (2% dilution)
          </span>
        </div>

        <div className="drop-calc__rows">
          {rows.map(row => (
            <div key={row.name} className="drop-row">
              <span className="drop-row__name" title={row.name}>{row.name}</span>
              <div className="drop-row__bar-wrap">
                <div
                  className="drop-row__bar"
                  style={{
                    width: `${row.barPercent}%`,
                    background: NOTE_COLORS[row.note] || 'var(--color-accent)',
                  }}
                />
              </div>
              <span className="drop-row__drops">{row.drops}dr</span>
            </div>
          ))}
        </div>

        <div className="drop-calc__total">Total: {total} drops</div>
      </div>
    </div>
  );
}
