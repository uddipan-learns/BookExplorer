import { useState } from 'react';

// This component handles the search input form
// Takes onSearch prop which is called when user submits
const SearchForm = ({ onSearch, onClear }) => {
  // Keep track of what the user types in the input field
  const [category, setCategory] = useState('');

  // When form is submitted, send the category to parent component
  const handleSubmit = (e) => {
    e.preventDefault();
    if (category.trim()) {
      onSearch(category.trim());
    }
  };

  // Update state whenever user types
  const handleInputChange = (e) => {
    setCategory(e.target.value);
  };

  // Clear input and results
  const handleClear = () => {
    setCategory('');
    onClear();
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={category}
          onChange={handleInputChange}
          placeholder="Enter book category (e.g., Science, Technology, Fiction)"
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all font-medium"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all font-medium"
        >
          Clear
        </button>
      </form>
    </div>
  );
};

export default SearchForm;
