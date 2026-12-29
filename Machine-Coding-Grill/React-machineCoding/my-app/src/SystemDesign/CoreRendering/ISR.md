Q 7.4 What is Incremental Static Regeneration (ISR)? How does stale-while-revalidate apply to pages?

v.v.imp
ISR (Incremental Static Regeneration) ek smart hybrid hai jo SSG ki speed aur SSR ka fresh data dono deta hai—bina poori website ko baar-baar rebuild kiye.

Problem Kya Thi?
Normal SSG mein pages build time par ek baar ban jaate hain. Agar baad mein kisi product ka price badal gaya, toh aapko poori site dobara build aur deploy karni padti hai—warna user ko purana (stale) data dikhta hai. ISR isi problem ko solve karta hai.

core explanation

1. Incremental Static Regeneration, solves SSG’s biggest limitation stale-content—without requiring a full site rebuild. It works on HTTP’s stale-while-revalidate caching strategy.
2. Initially, the page is served instantly as static HTML from the CDN. Once the configured revalidation window expires, the next visitor still gets the cached stale page immediately so there’s zero wait time, while Next.js regenerates the updated page in the background for subsequent visitors.
3. And when we need immediate updates—like a price or content change in a CMS—we can trigger on-demand revalidation via a webhook using revalidatePath or revalidateTag to rebuild only that specific page.

Time-based vs. On-demand: On-demand revalidation is cleaner and more efficient because pages only regenerate when data actually changes rather than polling on a timer.
