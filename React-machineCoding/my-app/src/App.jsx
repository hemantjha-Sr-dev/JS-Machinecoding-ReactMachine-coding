import "./App.css";
import FetchQuery from "./Components/fetchQuery";
// import InfiniteScroll from './Components/InfiniteScroll'
// import Search from './Components/Search'
// import TodoApp from './Components/Todo'
// import Todo from "./Components/Todo"
// import CheckboxGroup from './Components/checkbox'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClinet = new QueryClient();

function App() {
  return (
    <>
      {/* <CheckboxGroup/> */}
      {/* <Search/> */}
      {/* <TodoApp/> */}
      {/* <InfiniteScroll/> */}
      <QueryClientProvider client={queryClinet}>
        <FetchQuery />
      </QueryClientProvider>
    </>
  );
}

export default App;
