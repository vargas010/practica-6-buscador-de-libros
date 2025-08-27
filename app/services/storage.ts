import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book } from './api';

const FAVORITES_KEY = '@favorite_books';

export const getFavorites = async (): Promise<Book[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error getting favorites:', e);
    return [];
  }
};

export const saveFavorite = async (book: Book): Promise<Book[]> => {
  try {
    const favorites = await getFavorites();
    const newFavorites = [...favorites, book];
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    return newFavorites;
  } catch (e) {
    console.error('Error saving favorite:', e);
    throw e;
  }
};

export const removeFavorite = async (bookId: string): Promise<Book[]> => {
  try {
    const favorites = await getFavorites();
    const newFavorites = favorites.filter(book => book.id !== bookId);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    return newFavorites;
  } catch (e) {
    console.error('Error removing favorite:', e);
    throw e;
  }
};

export const isFavorite = async (bookId: string): Promise<boolean> => {
  try {
    const favorites = await getFavorites();
    return favorites.some(book => book.id === bookId);
  } catch (e) {
    console.error('Error checking favorite:', e);
    return false;
  }
};