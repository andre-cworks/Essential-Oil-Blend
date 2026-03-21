import { useState } from 'react';

const INITIAL = {
  search: '',
  family: '',
  note: '',
  intent: '',
  element: '',
  chakra: '',
  zodiac: '',
  planetaryDay: '',
};

export function useFilters() {
  const [filters, setFilters] = useState(INITIAL);

  const setFilter = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }));

  const clearFilters = () => setFilters(INITIAL);

  const hasMetaphysicalFilter =
    !!(filters.element || filters.chakra || filters.zodiac || filters.planetaryDay);

  return { filters, setFilter, clearFilters, hasMetaphysicalFilter };
}
