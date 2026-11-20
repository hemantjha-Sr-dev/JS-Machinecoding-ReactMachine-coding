import { createContext, useState , useContext } from "react";

const ThemeContext = createContext("light");

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const ThemeToggle = () => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
};
    return (
      <ThemeContext.Provider value={{ theme, ThemeToggle }}>
        {children}
      </ThemeContext.Provider>
    );
  
};

export const useTheme = () => useContext(ThemeContext);
