import useFetch from "./useFetch";

const ProductList = () => {
  const { loading, error, data } = useFetch("https://dummyjson.com/products");

  if (loading) {
    <p>{loading}</p>;
  }
  if (error) {
    <p>{error}</p>;
  }

  const products = data?.products ?? []; // response se products array nikalo, warna empty array [] do
  return (
    <>
      <div>ProductList</div>
      {products.map((item, id) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </>
  );
};

export default ProductList;
