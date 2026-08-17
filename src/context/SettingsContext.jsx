import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

const defaultSettings = {
  theme: "light",
  language: "en",
};

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("app-settings");

    if (saved) {
      return JSON.parse(saved).theme;
    }

    return defaultSettings.theme;
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("app-settings");

    if (saved) {
      return JSON.parse(saved).language;
    }

    return defaultSettings.language;
  });

  useEffect(() => {
    localStorage.setItem(
      "app-settings",
      JSON.stringify({
        theme,
        language,
      })
    );
  }, [theme, language]);

  function resetSettings() {
    setTheme("light");
    setLanguage("en");
  }

  return (
    <SettingsContext.Provider
      value={{
        theme,
        language,
        setTheme,
        setLanguage,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}