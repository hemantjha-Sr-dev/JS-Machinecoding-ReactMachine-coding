import React, { useEffect, useRef, useState } from "react";

const InfiniteScroll = () => {
  const [item, setItem] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const observerTarget = useRef();

  //data fetching logic
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const limit = 2;
      const skip = (page - 1) * limit;
      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
      );
      const result = await response.json();
      setItem((prev) => [...prev, ...result.products]);
      setLoading(false);
    };
    fetchData();
  }, [page]);

  //Intersection observer Logic for Throttling Feature

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      // Agar bottom element visible hai aur loading nahi ho rahi
      if (entries[0].isIntersecting && !loading) {
        setPage((prev) => prev + 1);
      }
    },
   { threshold: 0.1 } // 10% visible hote hi trigger ho
);

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      <div>InfiniteScroll</div>;
      {item.map((item) => {
        return <div>{item.title}</div>;
      })}

      <div ref={observerTarget}>
        {loading && <p>Loading more...</p>}
      </div>
    </>
  );
};

export default InfiniteScroll;
