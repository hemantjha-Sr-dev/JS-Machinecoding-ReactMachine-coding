Q 7.2 What is Server-Side Rendering (SSR)? Explain the request flow and hydration.

Ans --  SSR means server create the static HTML page  on every request the browser received that html page and load , user is able to see the content of that page after that JS loads and hydrates the page with interactivity.

What hydration actually does:

server sends the pre rendered html in browser user see the content js loads , react is not ignoring the html instaed of this they can attact the events for button , form submission etc .

// Server: renders React to HTML string
const html = renderToString(<App />);
// Result: <div><h1>Products</h1><ul><li>Shoes</li>...</ul></div>

// Client: hydrates the existing HTML (doesn't re-render)
hydrateRoot(document.getElementById('root'), <App />);
// React walks the DOM, attaches onClick handlers, sets up state

Hydration mismatch errors:
imp : 
If the server-rendered HTML doesn't match what React expects on the client, you get a hydration mismatch warning. Common causes:

// BAD: Different output on server vs client
function Greeting() {
  return <p>Current time: {new Date().toLocaleString()}</p>;
  // Server renders at 10:00:01, client hydrates at 10:00:03
  // HTML doesn't match → hydration error
}

// FIX: Use useEffect for client-only values
function Greeting() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    setTime(new Date().toLocaleString());
  }, []);
  return <p>Current time: {time ?? 'Loading...'}</p>;
}

When SSR is the right choice:

1 - e-commerce product pages ( SEO + fast FCP)
2 - news Articles , blogs  main content sites 
3 - any page where content is important before JS loads 

The cost of SSR:

Every request runs through your server, rendering React on every page load. This means server compute cost scales with traffic, server response time (TTFB) depends on data fetching speed, and you need caching strategies (CDN, Redis) to avoid re-rendering identical pages. SSR also requires a Node.js server — you can't host on a static CDN like you can with CSR or SSG.

Follow-up: "What's the Time To Interactive (TTI) problem with SSR?"

The user sees content immediately (good FCP), but they can't interact until JavaScript hydrates (potentially seconds later). If a user clicks a button before hydration completes, nothing happens. This gap between "looks ready" and "is ready" is called the "uncanny valley" of SSR. Solutions:


cache: "no-store" (Dynamic / SSR Behavior)
What it does: Next.js never caches the response. It skips the cache completely and fetches fresh data from the API on every single request.

Use case: Real-time or user-specific data—such as live seat availability, stock prices, shopping carts, or user dashboards.

const res = await fetch("https://api.example.com/live-seats", {
  cache: "no-store",
});