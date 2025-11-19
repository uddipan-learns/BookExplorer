// Component to display a single book card with cover, title, author, and year
const BookCard = ({ book }) => {
  const { title, authors, first_publish_year, cover_id } = book;

  // Build the cover image URL using the cover_id from API
  const coverUrl = cover_id
    ? `https://covers.openlibrary.org/b/id/${cover_id}-M.jpg`
    : 'https://via.placeholder.com/150x200?text=No+Cover';

  // Handle authors - join multiple authors with commas
  const authorNames = authors && authors.length > 0
    ? authors.map(author => author.name || author).join(', ')
    : 'Unknown Author';

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="h-64 bg-gray-200 flex items-center justify-center overflow-hidden">
        <img
          src={coverUrl}
          alt={`Cover of ${title}`}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150x200?text=No+Cover';
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 h-14">
          {title}
        </h3>

        <p className="text-sm text-gray-600 mb-1">
          <span className="font-medium">By:</span> {authorNames}
        </p>

        {first_publish_year && (
          <p className="text-sm text-gray-500">
            <span className="font-medium">Published:</span> {first_publish_year}
          </p>
        )}
      </div>
    </div>
  );
};

export default BookCard;
