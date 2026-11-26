import { useLanguage } from "../i18n/LanguageContext";

function Footer() {
  const { t } = useLanguage();
  return (
    <>
      <div className="contact">{t("Send Me Email:")} <a style={{textDecoration: "none"}} href="mailto:niloufar.moradijam@gmail.com">niloufar.moradijam@gmail.com</a></div>
    </>
  );
}

export default Footer;
