import React, { useEffect, useRef, useState } from "react";

const useThrottle = (value, limit = 800) => {
  const [throttlevalue, setThrottle] = useState(value);
  const lastrun = useRef(Date.now());

  useEffect(() => {
    const Handler = setTimeout(
      () => {
        if (Date.now() - lastrun.current >= limit) {
          setThrottle(value);
          lastrun.current = Date.now();
        }
      },
      limit - (Date.now() - lastrun.current),
    );

    return () => clearTimeout(Handler);
  }, [value, limit]);

  return throttlevalue;
};

export default useThrottle;
