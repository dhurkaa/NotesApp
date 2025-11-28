// src/context/ThemeContext.js
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";

const ThemeContext = createContext();
const THEME_KEY = "@notes-app-theme";

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState(systemScheme || "light");

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_KEY);
        if (saved === "light" || saved === "dark") setTheme(saved);
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(THEME_KEY, theme).catch(() => {});
  }, [theme]);

  const isDark = theme === "dark";

  const colors = useMemo(
    () => ({
      background: isDark ? "#020617" : "#f3f4f6",
      card: isDark ? "#0f172a" : "#ffffff",
      text: isDark ? "#f9fafb" : "#111827",
      secondaryText: isDark ? "#9ca3af" : "#4b5563",
      border: isDark ? "#1f2937" : "#e5e7eb",
      accent: "#6366f1",
      danger: "#ef4444",
      inputBg: isDark ? "#020617" : "#f9fafb",
      placeholder: isDark ? "#6b7280" : "#9ca3af",
    }),
    [isDark]
  );

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
