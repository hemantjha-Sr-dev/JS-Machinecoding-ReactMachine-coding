import { useEffect, useState } from "react";

const Search = () => {
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState(null);
  const [skipSearch, setSkipSearch] = useState(false);

  const getAlldata = async (searchText) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(searchText)}`,
      );
      const response = await res.json();
      setSuggestion(response.products || []);
      setShowDropdown(true);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (skipSearch) {
      setSkipSearch(false);
      return;
    }

    if (!query.trim()) {
      setSuggestion([]);
      setShowDropdown(false);
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      getAlldata(query.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (title) => {
    setSkipSearch(true);
    setQuery(title);
    setShowDropdown(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      <div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() =>
            query.trim() && suggestion.length > 0 && setShowDropdown(true)
          }
        />
        {loading && <span>Loading...</span>}
      </div>

      {error && <div>Error: {error.message}</div>}

      {showDropdown && !loading && (
        <ul>
          {suggestion.length > 0 ? (
            suggestion.map((item) => (
              <li
                key={item.id}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(item.title);
                }}
              >
                {item.title}
              </li>
            ))
          ) : (
            <li>No products found</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default Search;
