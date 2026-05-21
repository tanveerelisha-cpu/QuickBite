import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export interface FoodItem {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  instructions: string;
}

type FavoritesContextType = {
  favorites: FoodItem[];
  addFavorite: (item: FoodItem) => Promise<void>;
  removeFavorite: (id: number) => Promise<void>;
  clearFavorites: () => Promise<void>;
  isFavorite: (id: number) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addFavorite: async () => {},
  removeFavorite: async () => {},
  clearFavorites: async () => {},
  isFavorite: () => false,
});

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<FoodItem[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('@favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const addFavorite = async (item: FoodItem) => {
    try {
      const updated = [...favorites, item];
      setFavorites(updated);
      await AsyncStorage.setItem('@favorites', JSON.stringify(updated));
      Alert.alert('Success', 'Added to favorites!');
    } catch (error) {
      console.error('Error adding favorite:', error);
      Alert.alert('Error', 'Could not add to favorites.');
    }
  };

  const removeFavorite = async (id: number) => {
    try {
      const updated = favorites.filter(item => item.id !== id);
      setFavorites(updated);
      await AsyncStorage.setItem('@favorites', JSON.stringify(updated));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const clearFavorites = async () => {
    try {
      setFavorites([]);
      await AsyncStorage.removeItem('@favorites');
      Alert.alert('Success', 'Cleared all favorites!');
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  };

  const isFavorite = (id: number) => {
    return favorites.some(item => item.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, clearFavorites, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
