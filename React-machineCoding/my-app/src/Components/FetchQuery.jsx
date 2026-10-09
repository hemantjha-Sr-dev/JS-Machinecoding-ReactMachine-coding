import { useQuery } from "@tanstack/react-query";

const fetchProducts = async () => {
  const res = await fetch("https://dummyjson.com/products?limit=10");
  if (!res.ok) throw new Error("invalid api call");
  return res.json();
};

const FetchQuery = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error : {error.message}</p>;

  return (
    <>
      <div>fetchQuery</div>

      <div>
        {data?.products?.map((item) => (
          <div key={item.id}>{item.title}</div>
        ))}
      </div>
    </>
  );
};

export default FetchQuery;
