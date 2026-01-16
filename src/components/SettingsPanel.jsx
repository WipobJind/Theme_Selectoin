import { useSettings } from "../contexts/SettingsProvider";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div>
      <h3>Settings</h3>

      <div>
        <label>Theme: </label>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
      </div>

      <div>
        <label>Language: </label>
        <button onClick={() => setLanguage("en")}>EN</button>
        <button onClick={() => setLanguage("th")}>TH</button>
      </div>

      <div>
        <button onClick={resetSettings}>Reset</button>
      </div>
    </div>
  );
}