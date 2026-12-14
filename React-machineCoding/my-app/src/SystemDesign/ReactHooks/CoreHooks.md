Q 16.1 What are the gotchas with useState? Explain lazy initialization, batching, and functional updates.

Ans - Lazy initialization — avoid expensive computation on every render:

// BAD: computeInitialState() runs on EVERY render, not just the first
const [state, setState] = useState(computeExpensiveInitialState());
// GOOD: Pass a function — only runs on the first render
const [state, setState] = useState(() => computeExpensiveInitialState());

The function form (() => value) is only called during the initial render. The direct form (value) is evaluated on every render even though the result is thrown away after the first.

Functional updates — avoid stale state in closures:

// BUG: If clicked rapidly, count may not increment correctly
function Counter() {
const [count, setCount] = useState(0);

function handleClick() {
setCount(count + 1); // 'count' is captured from this render's closure
setCount(count + 1); // Same 'count' — both set to the same value
// Result: count increases by 1, not 2
}
}

// FIX: Use functional update — always gets the latest state
function Counter() {
const [count, setCount] = useState(0);

function handleClick() {
setCount(prev => prev + 1); // prev is always current
setCount(prev => prev + 1); // prev is now prev+1
// Result: count increases by 2
}
}

Batching — multiple setState calls = one re-render: imp
React 18 batches all state updates (even inside promises, setTimeout, and event handlers) into a single re-render. This is automatic — you don't need to do anything.

Q 16.2 What are the common pitfalls of useEffect? Explain dependency arrays, cleanup, and race conditions.

1 - Stale closure - when empty dependancy

useEffect(() => {
const id = setInterval(() => {
console.log(count); // Always 0 — captured from initial render
}, 1000);
return () => clearInterval(id);
}, []); // Empty deps → effect never re-runs, never gets new 'count'

if we add the count in empty dependancy then Effect re runs when count value changes
but if we use the setState((prev) => prev + 1) , then they dont have any issue even if dependancy is empty or not
