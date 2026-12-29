import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      return;
    }

    const fetchdata = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetch(url);
        if (!result.ok) {
          throw new Error("invalid api call");
        }
        const response = await result.json();
        setData(response);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchdata();
  }, [url]);

  return { loading, error, data };
};

export default useFetch;
