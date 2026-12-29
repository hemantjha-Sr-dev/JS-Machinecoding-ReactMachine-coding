# JavaScript & React Machine Coding

Practice code and notes for frontend interviews: JavaScript array problems, polyfills, React machine coding exercises, custom hooks and frontend system design. Several comments and notes are written in Hinglish.

## Structure

```
Machine-Coding-Grill/
├── JS/                      # JavaScript problems
└── React-machineCoding/
    └── my-app/              # React + Vite app and system design notes
```

## JavaScript

| Topic | File |
| --- | --- |
| `filter`, `map`, `reduce`, `find` questions | [FilterTrickyQuestions.js](Machine-Coding-Grill/JS/FilterTrickyQuestions.js), [FilterTricky2.js](Machine-Coding-Grill/JS/FilterTricky2.js) |
| Interview array problems | [TrickyArray.js](Machine-Coding-Grill/JS/InterviewPerspective/TrickyArray.js) |
| `Array.prototype.map` polyfill | [JSProblems.js](Machine-Coding-Grill/JS/JS-Polyfills/JSProblems.js) |

## React machine coding

All paths are inside [my-app/src](Machine-Coding-Grill/React-machineCoding/my-app/src).

| Exercise | Where |
| --- | --- |
| Autocomplete search | [SystemDesign/Coding/AutoCompelete](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/Coding/AutoCompelete) |
| Debounced search, infinite scroll, checkbox group, todo | [Components](Machine-Coding-Grill/React-machineCoding/my-app/src/Components) |
| CRUD task list | [Components/Crud](Machine-Coding-Grill/React-machineCoding/my-app/src/Components/Crud) |
| `useFetch`, `usePost`, `useReducer` | [Components/CustomeHook](Machine-Coding-Grill/React-machineCoding/my-app/src/Components/CustomeHook) |
| `useDebounce`, `useThrottle` | [CustomHook](Machine-Coding-Grill/React-machineCoding/my-app/src/CustomHook) |
| Todo with reducer, checklist | [MachineCodingHighLevel](Machine-Coding-Grill/React-machineCoding/my-app/src/MachineCodingHighLevel) |
| Theme context | [Theme.jsx](Machine-Coding-Grill/React-machineCoding/my-app/src/Theme.jsx) |

## System design notes

| Topic | Notes |
| --- | --- |
| Core rendering | [CSR](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/CoreRendering/CSR.md), [SSR](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/CoreRendering/SSR.md), [SSG](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/CoreRendering/SSG.md), [ISR](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/CoreRendering/ISR.md) |
| Modern rendering | [Streaming SSR](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/MordenRendering/StreamingSSR.md), [React Server Components](<Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/MordenRendering/ReactServerComponent(RSC).md>), [Progressive Hydration](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/MordenRendering/ProgressiveHydration.md) |
| React hooks | [Core hooks](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/ReactHooks/CoreHooks.md), [React 19 hooks](Machine-Coding-Grill/React-machineCoding/my-app/src/SystemDesign/ReactHooks/React19-Hooks.md) |

## Run the React app

Needs Node.js 20.19+ or 22.12+.

```sh
cd Machine-Coding-Grill/React-machineCoding/my-app
npm install
npm run dev
```

The app shows one exercise at a time (currently the autocomplete search). To try another, import it in [App.jsx](Machine-Coding-Grill/React-machineCoding/my-app/src/App.jsx) and render it.

## Tech

React 19, Vite 8, TanStack Query, ESLint
