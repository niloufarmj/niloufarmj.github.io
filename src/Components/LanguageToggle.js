import { useLanguage } from "../i18n/LanguageContext";

/* Small EN | DE pill. The active language gets the brand gradient. */
function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label="Language / Sprache">
      {["en", "de"].map((code) => (
        <button
          key={code}
          className={`lang-option ${lang === code ? "active" : ""}`}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageToggle;
