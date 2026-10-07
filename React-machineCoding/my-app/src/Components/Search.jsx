// Debounce: Network request rate limit karne ke liye.

// Cleanup Flag (cancelled): Race condition/stale data bug se bachne ke liye.

import { useEffect, useState } from "react";
import useDebounce from "../CustomeHooks/useDebounce";

const AutoSearch = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // 1. Value aur delay dono bhej rahe hain
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    //empty input handling : space ya empty text par api call. nhi hogi
    if (!debouncedSearch) {
      setData([]);
      return;
    }

    let isCancelled = false;

    const getAllData = async (query) => {
      try {
        setLoading(true);
        const url = `https://dummyjson.com/products/search?q=${query}`;
        const response = await fetch(url);
        const result = await response.json();

        if (!isCancelled) {
          setData(result.products || []);
        }
      } catch (error) {
        if (!isCancelled) {
          console.log("Fetch Error:", error);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };
    getAllData(debouncedSearch);

    return () => {
      isCancelled = true;
    };
  }, [debouncedSearch]);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Search Component</h3>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleChange}
      />

      {loading && <p>Loading...</p>}

      {!loading && data.map((item) => <p key={item.id}>{item.title}</p>)}

      {!loading && data.length === 0 && <p>No products found</p>}
    </div>
  );
};

export default AutoSearch;
