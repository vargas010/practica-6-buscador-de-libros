import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Book } from '../app/services/api';

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const thumbnail = book.volumeInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/150x220?text=No+Image';

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.volumeInfo.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Autor desconocido'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  thumbnail: {
    width: 50,
    height: 70,
    marginRight: 10
  },
  info: {
    flex: 1,
    justifyContent: 'center'
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5
  },
  author: {
    fontSize: 14,
    color: '#666'
  }
});

export default BookCard;