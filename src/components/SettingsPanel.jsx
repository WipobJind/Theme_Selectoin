import { useSettings } from "../contexts/SettingsProvider";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div className="settings-panel">
      <h3>{language === "en" ? "Settings" : "การตั้งค่า"}</h3>

      <div className="setting-group">
        <label>{language === "en" ? "Theme" : "ธีม"}</label>
        <button onClick={() => setTheme("light")} className={theme === "light" ? "active" : ""}>
          {language === "en" ? "Light" : "สว่าง"}
        </button>
        <button onClick={() => setTheme("dark")} className={theme === "dark" ? "active" : ""}>
          {language === "en" ? "Dark" : "มืด"}
        </button>
      </div>

      <div className="setting-group">
        <label>{language === "en" ? "Language" : "ภาษา"}</label>
        <button onClick={() => setLanguage("en")} className={language === "en" ? "active" : ""}>
          EN
        </button>
        <button onClick={() => setLanguage("th")} className={language === "th" ? "active" : ""}>
          TH
        </button>
      </div>

      <button onClick={resetSettings} className="reset-btn">
        {language === "en" ? "Reset to Defaults" : "รีเซ็ตค่าเริ่มต้น"}
      </button>
    </div>
  );
}