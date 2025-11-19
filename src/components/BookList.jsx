import BookCard from './BookCard';

// This component receives books from App.jsx and displays them
const BookList = ({ books }) => {
  if (!books || books.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">
          No books found. Try searching for a different category!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Found {books.length} book{books.length !== 1 ? 's' : ''}
      </h2>

      {/* Grid layout - responsive columns based on screen size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
