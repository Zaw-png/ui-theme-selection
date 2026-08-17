import { useSettings } from "../context/SettingsContext";

function SettingsPanel() {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  } = useSettings();

  return (
    <div className="panel">
      <h2>{language === "en" ? "Settings" : "การตั้งค่า"}</h2>

      <div className="section">
        <p>{language === "en" ? "Theme" : "ธีม"}</p>

        <button
          onClick={() => setTheme("light")}
          className={theme === "light" ? "active" : ""}
        >
          Light
        </button>

        <button
          onClick={() => setTheme("dark")}
          className={theme === "dark" ? "active" : ""}
        >
          Dark
        </button>
      </div>

      <div className="section">
        <p>{language === "en" ? "Language" : "ภาษา"}</p>

        <button
          onClick={() => setLanguage("en")}
          className={language === "en" ? "active" : ""}
        >
          EN
        </button>

        <button
          onClick={() => setLanguage("th")}
          className={language === "th" ? "active" : ""}
        >
          TH
        </button>
      </div>

      <button className="reset" onClick={resetSettings}>
        {language === "en" ? "Reset Settings" : "รีเซ็ตการตั้งค่า"}
      </button>
    </div>
  );
}

export default SettingsPanel;