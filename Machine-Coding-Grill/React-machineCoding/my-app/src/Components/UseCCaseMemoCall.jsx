import React, { useMemo } from "react";

//Every time the component renders, the filtering calculation runs again, even if products and search haven't changed.
const UseCCaseMemoCall = ({ products, search }) => {
  const filterProduct = products.filter((products) =>
    products.name.toLowerCase().includes(search.toLowerCase),
  );

  // Now the filtering result is reused when both dependencies remain unchanged.
  const filterproductss = useMemo(() => {
    return products.filter((products) =>
      products.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return (
    <>
      <div>{filterProduct.length} products</div>;
      <div>{filterproductss.length} products</div>;
    </>
  );
};

export default UseCCaseMemoCall;



//Use case 2: Preventing unnecessary child renders
const Child = React.memo(function Child({ config }) {
  console.log("Child rendered");
  return <div>{config.theme}</div>;
});

function Parent({ count }) {
  const config = useMemo(() => ({
    theme: "dark"
  }), []);

  return (
    <>
      <p>{count}</p>
      <Child config={config} />
    </>
  );
}

// Without useMemo, a new config object is created on every render. React.memo sees a different object reference and may render the child unnecessarily.
// With useMemo, the reference remains stable until dependencies change, allowing React.memo to skip that render when its other props also remain unchanged.
