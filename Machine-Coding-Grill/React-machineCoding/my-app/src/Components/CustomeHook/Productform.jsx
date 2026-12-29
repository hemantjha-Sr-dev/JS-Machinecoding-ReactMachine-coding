import React, { useState } from "react";
import usePost from "./usePost";

const Productform = () => {
  const [title, setTitle] = useState("");
  const { postData, loading, error, data } = usePost(
    "https://dummyjson.com/products/add",
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    postData({ title });
  };

  return (
    <>
      <div>Productform</div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
      {error && <p>{error.message}</p>}
      {data && <p>{data.title}</p>}
    </>
  );
};

export default Productform;
