import { useEffect, useState } from "react";

const useDebounce = (value, delay = 500) => {
  const [debounce, setDebounce] = useState(value);

  useEffect(() => {
    let timer = setTimeout(() => {
      setDebounce(value);
    }, delay);

    return () => clearInterval(timer);
  }, [value, delay]);

  return debounce;
};

export default useDebounce;
