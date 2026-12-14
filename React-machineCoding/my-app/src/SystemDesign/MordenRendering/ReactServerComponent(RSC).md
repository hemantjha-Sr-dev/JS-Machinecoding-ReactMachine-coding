Q 7.6 What are React Server Components (RSC)? How do they change the server/client boundary?

Ans - 

1. React server component are runs exclusively on server.
2. They never ship to browser and thier JavaScript is never downloaded by the client.
3. They can directly access databases, file systems, and internal services — things that normally require an API layer.

The fundamental shift:

** Before RSC, every React component was a client component — its code was bundled and sent to the browser, even if it only rendered static content. A product listing component that just displayed data from a database still shipped to the client as JavaScript, added to the bundle size, and hydrated on the client. **

Server Components (default in Next.js App Router):

1. Run on the server only
2. Access databases, file systems, environment variables directly
3. Their code is never sent to the browser (zero bundle impact)
4. Can't use state, effects, or browser APIs (no useState, no useEffect, no onClick)
5. Can render other Server Components or Client Components

Client Components (marked with "use client"):

1. Run on both server (for SSR) and client (for hydration + interactivity)
2. Can use state, effects, event handlers — everything you're used to
3. Their code IS sent to the browser (adds to bundle size)
4. Can only render other Client Components (can receive Server Components as children via props)

// Server Component (default) — runs ONLY on server
// This component's code is never sent to the browser

async function ProductPage({ params }) {
  // Direct database access — no API route needed
  const product = await db.product.findUnique({
    where: { slug: params.slug },
  });

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <ProductImages images={product.images} />  {/* Server Component */}

      {/* Client Component — needs interactivity */}
      <AddToCartButton productId={product.id} price={product.price} />
    </main>
  );
}

// Client Component — needs onClick handler
'use client';

import { useState } from 'react';

function AddToCartButton({ productId, price }) {
  const [added, setAdded] = useState(false);

  async function handleClick() {
    await addToCart(productId);
    setAdded(true);
  }

  return (
    <button onClick={handleClick} disabled={added}>
      {added ? 'Added to Cart' : `Add to Cart — ₹${price}`}
    </button>
  );
}

When to use Server vs Client Components: (v.v.v.Imp)

 --- Use Server Components for: data fetching, database access, rendering static or semi-static content, accessing backend services, heavy dependencies (markdown rendering, syntax highlighting — these libraries stay on the server).

 --- Use Client Components for: interactivity (click handlers, form inputs), browser APIs (localStorage, geolocation), state management (useState, useReducer), effects (useEffect, subscriptions), third-party libraries that use browser APIs.

The mental model:--- Start with everything as Server Components (the default). Add "use client" only when you need interactivity. Push the "use client" boundary as deep as possible — instead of making an entire page a Client Component because the header has a theme toggle, make only the theme toggle a Client Component.

Follow-up: "Can Server Components pass data to Client Components?"

Yes, through props — but only serializable data (strings, numbers, arrays, plain objects). You can't pass functions, classes, or Dates. This constraint exists because the server serializes the props to send them to the client. If you need a function, define it inside the Client Component.