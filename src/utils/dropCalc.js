import { findOil } from './oilUtils';

/**
 * Calculate drop allocations for a blend.
 *
 * Formula:
 *   totalDrops = bottleMl × 20 × 0.02  (2% dilution standard)
 *   Groups: Top=30%, Middle=50%, Base=20%
 *   Within each group: weight = 1/intensity; share = weight/Σweights
 *   drops = max(1, floor(share × groupAlloc))
 *   Last oil in each group absorbs the rounding remainder
 *   Empty note groups → redistribute allocation proportionally to remaining groups
 *
 * @param {string[]} blendNames - array of oil names
 * @param {number} bottleMl
 * @returns {{ name: string, note: string, drops: number, barPercent: number }[]}
 */
export function calculateDrops(blendNames, bottleMl) {
  if (!blendNames.length || !bottleMl) return [];

  const totalDrops = Math.round(bottleMl * 20 * 0.02);

  // Group oils by note
  const groups = { Top: [], Middle: [], Base: [] };
  for (const name of blendNames) {
    const oil = findOil(name);
    if (!oil) continue;
    groups[oil.note].push(oil);
  }

  // Base allocations (will be redistributed if a group is empty)
  const baseAlloc = { Top: 0.30, Middle: 0.50, Base: 0.20 };
  const emptyNotes = Object.keys(groups).filter(n => groups[n].length === 0);
  const filledNotes = Object.keys(groups).filter(n => groups[n].length > 0);

  // Redistribute empty allocations proportionally to filled groups
  let totalRedist = emptyNotes.reduce((s, n) => s + baseAlloc[n], 0);
  const filledBaseSum = filledNotes.reduce((s, n) => s + baseAlloc[n], 0);
  const alloc = {};
  for (const n of filledNotes) {
    alloc[n] = baseAlloc[n] + (totalRedist * (baseAlloc[n] / filledBaseSum));
  }
  for (const n of emptyNotes) {
    alloc[n] = 0;
  }

  const result = [];

  for (const noteType of ['Top', 'Middle', 'Base']) {
    const oils = groups[noteType];
    if (!oils.length) continue;

    const groupDrops = Math.round(totalDrops * alloc[noteType]);
    // Weights: lower intensity = more drops (for balance)
    const weights = oils.map(o => 1 / o.intensity);
    const weightSum = weights.reduce((a, b) => a + b, 0);

    let assigned = 0;
    for (let i = 0; i < oils.length; i++) {
      const isLast = i === oils.length - 1;
      const drops = isLast
        ? groupDrops - assigned
        : Math.max(1, Math.floor(groupDrops * (weights[i] / weightSum)));
      assigned += drops;
      result.push({ name: oils[i].name, note: noteType, drops });
    }
  }

  // Add bar percentages based on drop count
  const totalAssigned = result.reduce((s, r) => s + r.drops, 0);
  return result.map(r => ({
    ...r,
    barPercent: totalAssigned > 0 ? Math.round((r.drops / totalAssigned) * 100) : 0,
  }));
}
