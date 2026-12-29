7A. Core Rendering Strategies

Q 7.1 What is Client-Side Rendering (CSR)? What are its trade-offs?

CSR means the server sends a minimal HTML shell and a JavaScript bundle. The browser downloads the JavaScript, executes it, fetches data from APIs, and builds the entire page on the client. Until JavaScript runs, the user sees a blank page (or a loading spinner).

This is what you get with create-react-app, plain Vite + React, or any SPA without server-side rendering.

How it works:

server sends this :-

<!DOCTYPE html>
<html>
<head>
  <title>My App</title>
  <script defer src="/bundle.js"></script>
</head>
<body>
  <div id="root"></div>
  <!-- Empty. JavaScript will fill this. -->
</body>
</html>

** bundle.js (could be 200KB-2MB) **

The timeline a user experiences:

HTML Arrives - js downloads and parses - react mounts - api call - event attaches

When CSR works well:

1.Dashboard and admin panel where SEO is not that important 2. highly interactive application where first time load is fine like figma , notion google docs

When CSR is the wrong choice:

1. content heavy pages needs SEO
   2 . slow network 3G rural areas

The core metrics affected:

FCP - Bad - nothing renders until JS executes
LCP - Bad - main content wait for js + api call
INP - good onces js Loads
SEO & CLS - bad because of delaying the intial render

Follow-up: "How would you improve CSR performance without switching to SSR?"

1. code splitting ( load js where it needed )
2. preloading critical chunks - Lazy loading
   --> React mein critical chunks preload karne ke liye React.lazy() ke saath component ke import ko pehle hi trigger kar dete hain.

import React, { Suspense, useEffect } from "react";

// 1. Component ko lazy load karne ka function
const loadDashboard = () => import("./Dashboard");
const Dashboard = React.lazy(loadDashboard);

export default function App() {
useEffect(() => {
// 2. App khulte hi background mein Dashboard chunk preload kar lo
loadDashboard();
}, []);
loadDashboard() ko useEffect mein call karne se browser background mein Dashboard.js chunk pehle hi download kar leta hai.

return (
<Suspense fallback={<p>Loading...</p>}>
<Dashboard />
</Suspense>
);
}

3. Skeleton screen for precived performance
4. Service Worker Caching for Return Visits -- servic worker download the js , html and css in background whence the application loads so the user reviste so there page is loaded and make web app fast.
5. Route-Aware API Calls

In React normal when component render , they usually run inside the useEffect , beacuse of this first the component open then load then api data comes , but the use of route based fetching the data comes when new route open , data is from the current route .
