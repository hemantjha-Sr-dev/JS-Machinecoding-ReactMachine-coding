import { createContext, useState , useContext } from "react";

const ThemeContext = createContext("light");

export const ThemeProvider = ({ children }) => {
  // Yeh line ek ThemeProvider component banati aur export karti hai, jo apne andar aane wale components (children) ko theme data aur toggleTheme function supply karti hai.
  const [theme, setTheme] = useState("light");

  const ThemeToggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
};
    return (
      <ThemeContext.Provider value={{ theme, ThemeToggle }}> 
      {/* iss hum theme and themetoggle ko alag components mein leke jaenge */}
        {children}
      </ThemeContext.Provider>
    );

  
};

export const useTheme = () => useContext(ThemeContext);
