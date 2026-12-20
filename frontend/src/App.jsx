
import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import BookDetails from './components/BookDetails';
import Footer from './components/Footer';

import { searchBooks, getBookDetails } from './services/bookService';

function App() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Charger automatiquement les premiers livres
  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true);
        const data = await searchBooks('');
        setBooks(data.books);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  // Rechercher des livres
  async function handleSearch(search) {
    try {
      setLoading(true);
      setError('');
      setSelectedBook(null);
      setSearched(true);

      const data = await searchBooks(search);
      setBooks(data.books);
    } catch (err) {
      setError(err.message);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  // Récupérer les détails d'un livre sélectionné
  async function handleBookClick(book) {
    try {
      setLoading(true);
      setError('');

      const bookId = book.id.split('/').pop();
      const data = await getBookDetails(bookId);

      setSelectedBook({
        ...book,
        ...data,
        author: book.authors?.join(', ') || 'Auteur inconnu',
        coverId: data.covers?.[0] || book.coverId
      });

      navigate(`/books/${bookId}`);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F7F3] flex flex-col">

      <Header />

      <main className="flex-1">

        {!selectedBook && (
          <>
            <SearchBar onSearch={handleSearch} />

            {searched && !loading && !error && books.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                Aucun livre trouvé.
              </p>
            )}

            <BookList
              books={books}
              onBookClick={handleBookClick}
            />
          </>
        )}

        {loading && (
          <p className="text-center text-[#172C27] py-8">
            Chargement en cours...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600 py-8">
            {error}
          </p>
        )}

        {selectedBook && (
          <BookDetails book={selectedBook} />
        )}

      </main>

      <Footer />

    </div>
  );
}

export default App;
