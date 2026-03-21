import { OILS } from '../data/oils';
import { INTENTS_MAP } from '../data/intents';
import { SYMPTOM_MAP } from '../data/symptoms';

/**
 * Find an oil object by name. Supports exact, case-insensitive, and partial matching.
 * Strips "Organic" qualifier for looser matching if needed.
 */
export function findOil(name) {
  if (!name) return null;
  const lower = name.toLowerCase().trim();
  // Exact match (case-insensitive)
  let oil = OILS.find(o => o.name.toLowerCase() === lower);
  if (oil) return oil;
  // startsWith
  oil = OILS.find(o => o.name.toLowerCase().startsWith(lower));
  if (oil) return oil;
  // includes
  oil = OILS.find(o => o.name.toLowerCase().includes(lower));
  if (oil) return oil;
  // Strip "Organic" and retry
  const stripped = lower.replace(/\s*organic\s*/i, '').trim();
  oil = OILS.find(o => o.name.toLowerCase().replace(/\s*organic\s*/i, '').trim() === stripped);
  return oil || null;
}

/** Return the canonical name of an oil by lookup, or the original string if not found. */
export function findOilName(name) {
  const oil = findOil(name);
  return oil ? oil.name : name;
}

/**
 * Apply all active filters and return a sorted list of oils.
 * Filter logic: AND across all active dimensions.
 * Search: symptom lookup first → oil name/tags/benefits fallback.
 */
export function getFilteredOils(filters) {
  const { search, family, note, intent, element, chakra, zodiac, planetaryDay } = filters;

  // Resolve symptom search to an allowed-names set
  let symptomNames = null;
  if (search) {
    const lowerSearch = search.toLowerCase().trim();
    // Check symptom map (exact key, then partial key)
    const symptomKey = Object.keys(SYMPTOM_MAP).find(k => k === lowerSearch)
      || Object.keys(SYMPTOM_MAP).find(k => k.includes(lowerSearch) || lowerSearch.includes(k));
    if (symptomKey) {
      symptomNames = new Set(SYMPTOM_MAP[symptomKey].map(n => n.toLowerCase()));
    }

    // Also check intent map
    if (!symptomNames) {
      const intentKey = Object.keys(INTENTS_MAP).find(k => k === lowerSearch)
        || Object.keys(INTENTS_MAP).find(k => k.includes(lowerSearch) || lowerSearch.includes(k));
      if (intentKey) {
        symptomNames = new Set(INTENTS_MAP[intentKey].map(n => n.toLowerCase()));
      }
    }
  }

  return OILS.filter(oil => {
    // Text search filter
    if (search) {
      const lowerSearch = search.toLowerCase().trim();
      if (symptomNames) {
        if (!symptomNames.has(oil.name.toLowerCase())) return false;
      } else {
        // Fallback: name / tags / benefits match
        const inName = oil.name.toLowerCase().includes(lowerSearch);
        const inTags = oil.tags.some(t => t.toLowerCase().includes(lowerSearch));
        const inBenefits = oil.benefits.toLowerCase().includes(lowerSearch);
        if (!inName && !inTags && !inBenefits) return false;
      }
    }

    // Intent filter
    if (intent) {
      const intentOils = INTENTS_MAP[intent];
      if (!intentOils) return false;
      const intentSet = new Set(intentOils.map(n => n.toLowerCase()));
      if (!intentSet.has(oil.name.toLowerCase())) return false;
    }

    // Structural filters
    if (family && oil.family !== family) return false;
    if (note && oil.note !== note) return false;
    if (element && oil.element !== element) return false;
    if (chakra && !oil.chakras.includes(chakra)) return false;
    if (zodiac && !oil.zodiac.includes(zodiac)) return false;
    if (planetaryDay && !oil.planetaryDays.includes(planetaryDay)) return false;

    return true;
  });
}
