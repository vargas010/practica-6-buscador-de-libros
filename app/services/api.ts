import axios from 'axios';

const API_BASE_URL = 'https://www.googleapis.com/books/v1';

export interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    publishedDate?: string;
    description?: string;
    imageLinks?: {
      thumbnail: string;
    };
    pageCount?: number;
  };
}

export const searchBooks = async (query: string): Promise<Book[]> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/volumes?q=${encodeURIComponent(query)}&maxResults=20`
    );
    return response.data.items || [];
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
};

export const getBookDetails = async (bookId: string): Promise<Book> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/volumes/${bookId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching book details:', error);
    throw error;
  };
};