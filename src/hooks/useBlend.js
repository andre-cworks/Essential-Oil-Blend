import { useState, useEffect } from 'react';

export function useBlend() {
  const [blend, setBlend] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentBlend') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('currentBlend', JSON.stringify(blend));
  }, [blend]);

  const addOil = (name) =>
    setBlend(prev => prev.includes(name) ? prev : [...prev, name]);

  const removeOil = (name) =>
    setBlend(prev => prev.filter(n => n !== name));

  const clearBlend = () => setBlend([]);

  const loadBlend = (names) => setBlend(names);

  return { blend, addOil, removeOil, clearBlend, loadBlend };
}
