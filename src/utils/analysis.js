import { OILS } from '../data/oils';
import { findOil } from './oilUtils';

/**
 * Analyse a blend and return note balance, intensity score, and smart alerts.
 *
 * @param {string[]} blendNames
 * @returns {{
 *   noteBalance: { Top: number, Middle: number, Base: number },
 *   intensityScore: number,
 *   intensityLabel: string,
 *   alerts: { type: 'warning'|'info', message: string, suggestions: string[] }[]
 * }}
 */
export function analyzeBlend(blendNames) {
  const empty = {
    noteBalance: { Top: 0, Middle: 0, Base: 0 },
    intensityScore: 0,
    intensityLabel: 'No oils',
    alerts: [],
  };
  if (!blendNames.length) return empty;

  const oils = blendNames.map(findOil).filter(Boolean);
  if (!oils.length) return empty;

  // Note balance (percentage)
  const counts = { Top: 0, Middle: 0, Base: 0 };
  for (const o of oils) counts[o.note]++;
  const total = oils.length;
  const noteBalance = {
    Top: Math.round((counts.Top / total) * 100),
    Middle: Math.round((counts.Middle / total) * 100),
    Base: Math.round((counts.Base / total) * 100),
  };

  // Average intensity
  const avgIntensity = oils.reduce((s, o) => s + o.intensity, 0) / oils.length;
  const intensityScore = Math.round(avgIntensity * 10) / 10;
  const intensityLabel =
    intensityScore < 1.5 ? 'Very Subtle' :
    intensityScore < 2.5 ? 'Subtle' :
    intensityScore < 3.5 ? 'Balanced' :
    intensityScore < 4.5 ? 'Bold' : 'Very Bold';

  // Smart alerts
  const alerts = [];
  const blendSet = new Set(blendNames.map(n => n.toLowerCase()));

  if (noteBalance.Top >= 70) {
    // Suggest base note oils not already in blend
    const suggestions = OILS
      .filter(o => o.note === 'Base' && !blendSet.has(o.name.toLowerCase()))
      .slice(0, 3)
      .map(o => o.name);
    alerts.push({
      type: 'warning',
      message: `Heavy on top notes (${noteBalance.Top}%). Consider adding a base note for longevity.`,
      suggestions,
    });
  }

  if (noteBalance.Base >= 40) {
    const suggestions = OILS
      .filter(o => o.note === 'Top' && !blendSet.has(o.name.toLowerCase()))
      .slice(0, 3)
      .map(o => o.name);
    alerts.push({
      type: 'warning',
      message: `Heavy on base notes (${noteBalance.Base}%). Consider adding a top note for brightness.`,
      suggestions,
    });
  }

  if (counts.Middle === 0 && total >= 2) {
    const suggestions = OILS
      .filter(o => o.note === 'Middle' && !blendSet.has(o.name.toLowerCase()))
      .slice(0, 3)
      .map(o => o.name);
    alerts.push({
      type: 'info',
      message: 'No middle (heart) notes — they bridge top and base and add body.',
      suggestions,
    });
  }

  return { noteBalance, intensityScore, intensityLabel, alerts };
}

/**
 * Suggest oils that pair well with the current blend (frequency-ranked).
 *
 * @param {string[]} blendNames
 * @returns {{ name: string, count: number, pairedWith: string[] }[]}
 */
export function getSynergySuggestions(blendNames) {
  if (!blendNames.length) return [];

  const blendSet = new Set(blendNames.map(n => n.toLowerCase()));
  const freq = {};     // name → count
  const paireds = {};  // name → which blend oils it pairs with

  for (const name of blendNames) {
    const oil = findOil(name);
    if (!oil) continue;
    for (const suggested of oil.blendsWith) {
      const lower = suggested.toLowerCase();
      if (blendSet.has(lower)) continue; // already in blend
      // Resolve to canonical name if in DB, else use as-is
      const canonical = OILS.find(o => o.name.toLowerCase() === lower)?.name || suggested;
      freq[canonical] = (freq[canonical] || 0) + 1;
      if (!paireds[canonical]) paireds[canonical] = [];
      paireds[canonical].push(name);
    }
  }

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count, pairedWith: paireds[name] }));
}
