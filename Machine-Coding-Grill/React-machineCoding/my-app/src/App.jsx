import "./App.css";
import Addtask from "./Components/Crud/Addtask";
import Productform from "./Components/CustomeHook/Productform";
import ProductList from "./Components/CustomeHook/ProductList";
import FetchQuery from "./Components/fetchQuery";
import CheckList from "./MachineCodingHighLevel/CheckList";
import TodoApp from "./MachineCodingHighLevel/CrudReducer";
import Search from "./SystemDesign/Coding/AutoCompelete/Search";
import { useTheme } from "./Theme";
// import Productreduc from "./MachineCodingHighLevel/Productreduc";
// import InfiniteScroll from './Components/InfiniteScroll'
// import Search from './Components/Search'
// import TodoApp from './Components/Todo'
// import Todo from "./Components/Todo"
// import CheckboxGroup from './Components/checkbox'
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// const queryClient = new QueryClient();

function App() {
  // const { theme, ThemeToggle} = useTheme();
  return (
    <>
      {/* <div
      style={{
        backgroundColor: theme === 'light' ? '#ffffff' : '#222222',
        color: theme === 'light' ? '#000000' : '#ffffff',
        minHeight: '100vh',
        padding: 24,
      }}
    >
      <h1>Theme: {theme}</h1>
      <button onClick={ThemeToggle}>Switch Theme</button>
    </div> */}
      {/* <CheckboxGroup/> */}
      {/* <Search/> */}
      {/* <TodoApp/> */}
      {/* <InfiniteScroll/> */}
      {/* <QueryClientProvider client={queryClient}>
        <FetchQuery />
      </QueryClientProvider> */}
      {/* <Addtask/> */}
      {/* <ProductList/> */}
      {/* <Productform/>
       */}
      {/* <Productreduc/> */}
      {/* <CheckList/> */}
      {/* <TodoApp/> */}
      <Search />
    </>
  );
}

export default App;
