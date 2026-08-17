import { useSettings } from "../context/SettingsContext";

function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div className="preview">
      <h2>{language === "en" ? "Preview" : "ตัวอย่าง"}</h2>

      <p>
        <strong>
          {language === "en" ? "Current Theme:" : "ธีมปัจจุบัน:"}
        </strong>{" "}
        {theme}
      </p>

      <p>
        <strong>
          {language === "en"
            ? "Current Language:"
            : "ภาษาปัจจุบัน:"}
        </strong>{" "}
        {language.toUpperCase()}
      </p>

      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
}

export default PreviewCard;