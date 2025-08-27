import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, Button, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Book } from './services/api';
import { isFavorite, saveFavorite, removeFavorite } from './services/storage';

export default function DetailsScreen() {
  const { book: bookJson } = useLocalSearchParams();
  const book: Book = JSON.parse(bookJson as string);
  const [favorite, setFavorite] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    try {
      const isFav = await isFavorite(book.id);
      setFavorite(isFav);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const toggleFavorite = async () => {
    try {
      if (favorite) {
        await removeFavorite(book.id);
        setFavorite(false);
        Alert.alert('Eliminado de favoritos');
      } else {
        await saveFavorite(book);
        setFavorite(true);
        Alert.alert('Añadido a favoritos');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      Alert.alert('Error', 'No se pudo actualizar favoritos');
    }
  };

  const volumeInfo = book.volumeInfo || {};
  const thumbnail = volumeInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/150x220?text=No+Image';

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
      
      <View style={styles.details}>
        <Text style={styles.title}>{volumeInfo.title}</Text>
        <Text style={styles.authors}>
          {volumeInfo.authors ? volumeInfo.authors.join(', ') : 'Autor desconocido'}
        </Text>
        
        <View style={styles.meta}>
          <Text style={styles.published}>
            Publicado: {volumeInfo.publishedDate || 'Fecha desconocida'}
          </Text>
          <Text style={styles.pages}>
            Páginas: {volumeInfo.pageCount || 'N/A'}
          </Text>
        </View>

        <Text style={styles.description}>
          {volumeInfo.description || 'No hay descripción disponible.'}
        </Text>

        <Button
          title={favorite ? 'Eliminar de Favoritos' : 'Añadir a Favoritos'}
          onPress={toggleFavorite}
          color={favorite ? '#ff4444' : '#007bff'}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10
  },
  thumbnail: {
    width: 200,
    height: 300,
    alignSelf: 'center',
    marginBottom: 20
  },
  details: {
    paddingHorizontal: 10
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center'
  },
  authors: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: 'center'
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  published: {
    fontSize: 14,
    color: '#666'
  },
  pages: {
    fontSize: 14,
    color: '#666'
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20
  }
});