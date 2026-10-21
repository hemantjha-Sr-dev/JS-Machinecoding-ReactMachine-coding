//UseEffect use cases :-

// 1 : Fetching Api Data :
// The API request is a side effect. It shouldn't run during the rendering calculation itself.
// The cleanup aborts the request when the component no longer needs it.
import { useState, useEffect } from "react";

const UseCases = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const controller = new AbortController();
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          signal: controller.signal,
        },
      );
      if (!response.ok) {
        throw new Error("invalid call");
      }
      const result = response.json();
      setData(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.log(error);
      }
    }
  };

  //   Use case 2: Browser event listeners

  useEffect(() => {
    const handleResize = () => {
      console.log(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
    // Why? The component connects to a browser event system. Cleanup prevents the listener from lingering after unmount.
  });

//   Use case 3: Timers

useEffect(()=>{
    const timers = setTimeout(()=>{
        console.log("runs every second")

    },1000)
    return () => clearTimeout(timers)
    // Why? The effect creates a timer, and cleanup releases that resource.
},[])

  useEffect(() => {
    getData();

    return () => controller.abort;
  }, []);
  return <div>UseCases</div>;
};

export default UseCases;



// Trade-off -- important

// Adds lifecycle complexity
// Missing cleanup can cause leaks or duplicate subscriptions
// Incorrect dependencies can cause stale values or excessive execution
// State updates inside effects can trigger extra renders
// Effects generally don't run during server rendering


import { useLayoutEffect, useRef, useState } from "react";

function Example() {
  const boxRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const boxHeight = boxRef.current.getBoundingClientRect().height;
    setHeight(boxHeight);
  }, []);

  return (
    <>
      <div ref={boxRef}>Hello React!</div>
      <p>Box height: {height}px</p>
    </>
  );
}
// export default Example;

// getBoundingClientRect() → element ki size aur position.
// useRef() → DOM element tak pahunchne ke liye.
// useLayoutEffect() → zaroori measurement browser paint se pehle karne ke liye.
