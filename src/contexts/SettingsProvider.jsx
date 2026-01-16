import { useContext, useState, useEffect, useRef } from "react";
import { SettingsContext } from "./SettingsContext";

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  const [language, setLanguageState] = useState("en");
  const isFirstRender = useRef(true);

  // Load from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("app-settings");
    if (saved) {
      const parsed = JSON.parse(saved);
      setThemeState(parsed.theme ?? "light");
      setLanguageState(parsed.language ?? "en");
    }
    isFirstRender.current = false;
  }, []);

  // Save to localStorage when theme or language changes (skip first render)
  useEffect(() => {
    if (isFirstRender.current) {
      return;
    }
    const settings = { theme, language };
    localStorage.setItem("app-settings", JSON.stringify(settings));
  }, [theme, language]);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
  };

  const setLanguage = (newLanguage) => {
    setLanguageState(newLanguage);
  };

  const resetSettings = () => {
    setThemeState("light");
    setLanguageState("en");
  };

  return (
    <SettingsContext.Provider value={{ theme, language, setTheme, setLanguage, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}