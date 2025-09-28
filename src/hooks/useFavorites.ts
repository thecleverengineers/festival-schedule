import { useState, useEffect } from 'react';
import { EventData } from '@/data/realScheduleData';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('hornbill-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const addToFavorites = (eventId: string) => {
    const newFavorites = [...favorites, eventId];
    setFavorites(newFavorites);
    localStorage.setItem('hornbill-favorites', JSON.stringify(newFavorites));
  };

  const removeFromFavorites = (eventId: string) => {
    const newFavorites = favorites.filter(id => id !== eventId);
    setFavorites(newFavorites);
    localStorage.setItem('hornbill-favorites', JSON.stringify(newFavorites));
  };

  const toggleFavorite = (eventId: string) => {
    if (favorites.includes(eventId)) {
      removeFromFavorites(eventId);
    } else {
      addToFavorites(eventId);
    }
  };

  const isFavorite = (eventId: string) => {
    return favorites.includes(eventId);
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite
  };
};