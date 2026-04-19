import { createContext, useContext, useState } from "react";

// 1. Create context
const AppContext = createContext();

// 2. Provider
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState("Sahil");
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      theme,
      toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

// 3. Custom hook (BEST PRACTICE)
export const useApp = () => useContext(AppContext);