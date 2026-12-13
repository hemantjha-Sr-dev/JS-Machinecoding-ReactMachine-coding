import React, { useReducer, useState } from "react";

const intialState = { count: 0 };

function counterReducer(state, action) {
  // pehla argument state aur doosra action ((state, action)).
  switch (action.type) {
    case "INCRIMENT":
      return { count: state.count + 5 };
    case "DECREMENT":
      return { count: Math.max( 0 , state.count - 5) };
    case "RESET":
      return intialState;
    case "SET":
      return { count: Number(action.payload || 0) };
    // Input se aane wali value string hoti hai (jaise "25"),
    //  isliye Number(...) se number mein badla.
    default:
      return state;
  }
}

const Productreduc = () => {
  const [state, dispatch] = useReducer(counterReducer, intialState);
  const [inputValue, setInputValue] = useState("");

  const handleSet = () => {
  dispatch({ type : "SET" , payload : inputValue})
  setInputValue("")
  }

  return (
    <>
      <div>useReducerhook</div>
      <p>Count : {state.count}</p>
      <button onClick={() => dispatch({ type: "INCRIMENT" })}>INC</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>DEC</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleSet}>Set Value</button>
      </div>
    </>
  );
};

export default Productreduc;
