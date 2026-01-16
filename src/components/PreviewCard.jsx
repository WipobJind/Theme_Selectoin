import { useSettings } from "../contexts/SettingsProvider";

export default function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div className="preview-card">
      <h3>{language === "en" ? "Preview" : "ตัวอย่าง"}</h3>
      <p>
        <strong>{language === "en" ? "Current Theme:" : "ธีมปัจจุบัน:"}</strong> {theme}
      </p>
      <p>
        <strong>{language === "en" ? "Current Language:" : "ภาษาปัจจุบัน:"}</strong> {language}
      </p>
      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
}