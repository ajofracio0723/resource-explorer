'use client';

import { useState, useEffect } from 'react';
import { getFavorites, toggleFavorite as toggleFavoriteStorage } from '@/lib/favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const toggleFavorite = (characterId: number) => {
    const newIsFavorite = toggleFavoriteStorage(characterId);
    setFavorites(getFavorites());
    return newIsFavorite;
  };

  const isFavorite = (characterId: number) => {
    return favorites.includes(characterId);
  };

  return { favorites, toggleFavorite, isFavorite };
}