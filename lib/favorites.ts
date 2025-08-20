'use client';

const FAVORITES_KEY = 'rick-morty-favorites';

export function getFavorites(): number[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(characterId: number): boolean {
  if (typeof window === 'undefined') return false;
  
  const favorites = getFavorites();
  const isCurrentlyFavorite = favorites.includes(characterId);
  
  const newFavorites = isCurrentlyFavorite
    ? favorites.filter(id => id !== characterId)
    : [...favorites, characterId];
  
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
  
  return !isCurrentlyFavorite;
}

export function isFavorite(characterId: number): boolean {
  return getFavorites().includes(characterId);
}