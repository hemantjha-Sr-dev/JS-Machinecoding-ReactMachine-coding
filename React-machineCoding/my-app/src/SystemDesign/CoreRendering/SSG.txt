Q 7.3 What is Static Site Generation (SSG)? When does it make sense?

Ans - 1. SSG renders the pages to html at build time not on every request time.
      2. When user visit on page the server or CDN(Content delivery Network) serves the pre-built html static page , no server renderig page happens per request.

How it works:

Build Time (once, during deployment):
  ───────────────────────────────────────
  Framework fetches data from CMS/DB/API
  → Renders every page to static HTML
  → Outputs /products/shoes.html, /about.html, etc.
  → Deploys static files to CDN

  Request Time (every visit):
  ───────────────────────────────────────
  User requests /products/shoes
  → CDN serves pre-built shoes.html instantly
  → No server processing, no database queries
  → JavaScript hydrates for interactivity

  When SSG is the right choice:
  
  1. Blog posts, documentation, marketing pages — content changes rarely
  2. Any page where the content is the same for every user (no personalization)
  3. Sites where performance is critical — static files from a CDN are the fastest possible delivery

  When SSG doesn't work:
  
  1. Frequently updated content (live scores, stock prices) — stale within seconds
  2. Content that changes based on request (geolocation, A/B tests)

The build time problem: IMP

If you have 100,000 pages, SSG builds all 100,000 at deploy time. This can take 30-60 minutes. Every deployment, even if you only changed one page, rebuilds everything. This is where ISR (next question) comes in.

Follow-up: "Can you mix SSG with client-side data fetching?" IMP

Yes, and this is the common pattern. The static HTML contains the unchanging content (product name, description, images), and client-side JavaScript fetches dynamic content (current price, inventory status, user reviews) after hydration. The user sees the static content instantly and the dynamic parts load moments later.

cache: "force-cache" (Static / SSG Behavior)
What it does: Next.js fetches the data once (at build time or first request) and stores it in the server cache indefinitely until you redeploy or manually revalidate it.

Use case: Content that rarely changes—such as blog posts, product descriptions, or static marketing pages.
const res = await fetch("https://api.example.com/posts", {
  cache: "force-cache",
});
