import { useState } from 'react';
import axios from 'axios';
import SearchForm from './components/SearchForm';
import BookList from './components/BookList';

// Main App component - manages state and API calls
function App() {
  // useState hooks to manage app state
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchCategory, setSearchCategory] = useState('');

  // Function to fetch books from Open Library API
  // Uses axios to make GET request to API endpoint
  const fetchBooks = async (category) => {
    setLoading(true);
    setError(null);
    setSearchCategory(category);

    try {
      const response = await axios.get(
        `https://openlibrary.org/subjects/${category.toLowerCase()}.json`,
        {
          params: {
            limit: 20,
          },
        }
      );

      const fetchedBooks = response.data.works || [];
      setBooks(fetchedBooks);

      if (fetchedBooks.length === 0) {
        setError(`No books found for category: ${category}`);
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError(
        `Failed to fetch books. Please check the category name and try again.`
      );
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle search submission from SearchForm component
  const handleSearch = (category) => {
    fetchBooks(category);
  };

  // Clear search results and reset state
  const handleClear = () => {
    setBooks([]);
    setSearchCategory('');
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center text-gray-800">
            📚 Book Explorer
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Discover books by category using Open Library API
          </p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        <SearchForm onSearch={handleSearch} onClear={handleClear} />

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-lg text-gray-600">
              Searching for books in "{searchCategory}"...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center max-w-2xl mx-auto">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && <BookList books={books} />}

        {!loading && !error && books.length === 0 && !searchCategory && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              👋 Welcome! Enter a book category above to start exploring.
            </p>
            <p className="text-gray-500 mt-2">
              Try: Science, Technology, Fiction, History, Philosophy, etc.
            </p>
          </div>
        )}
      </main>

      <footer className="bg-white shadow-md mt-12">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-gray-600 text-sm">
            Data provided by{' '}
            <a
              href="https://openlibrary.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Open Library
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
