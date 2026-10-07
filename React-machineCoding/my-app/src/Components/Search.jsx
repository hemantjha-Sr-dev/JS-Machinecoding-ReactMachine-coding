// Debounce: Network request rate limit karne ke liye.
// Cleanup Flag (cancelled): Race condition/stale data bug se bachne ke liye.

import React, { useEffect, useState } from "react";
import useDebounce from "../CustomeHooks/useDebounce";

const Search = () => {
  const [data, setData] = useState([]);
  const [isLoding, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const debounceSearch = useDebounce(search, 500);

  useEffect(() => {
     //empty input handling : space ya empty text par api call. nhi hogi
    if (!debounceSearch.trim()) {
      setData([]);
      return;
    }

    let isCancelled = false;

    const getAlldata = async (query) => {
      try {
        setLoading(true);
        const url = `https://dummyjson.com/products/search?q=${query}`;
        const response = await fetch(url);
        const result = await response.json();

        if (!isCancelled) {
          setData(result.products || []);
          console.log("kaha h data ", result.products);
        }
      } catch (error) {
        if (!isCancelled) {
          console.log("error", error);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    getAlldata(debounceSearch);

    return () => {
      isCancelled = true;
    };
  }, [debounceSearch]);

  return (
    <>
      <div>Search</div>;
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {isLoding && <p>...Loading</p>}
        {!isLoding &&
          data.map((item) => {
            return <div>{item.title}</div>;
          })}
        {!isLoding && data.length === 0 && <p>No products found</p>}
      </div>
    </>
  );
};

export default Search;
