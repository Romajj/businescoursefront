import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

const currentYear = new Date().getFullYear();

const Footer = () => {
  const { t } = useTranslationWrapper();

  return (
    <footer>
      <div className="container">
        <div className="section-bg-wrap">
          <img src="/img/main-bg.webp" alt="" />
        </div>

        <div className="footer">
          <div>
            <a href="#" className="logo">
            </a>
            <p>{t("footerDescription")}</p>
            <div className="social">
              <a href="#" className="fb" target="_blank"></a>
              <a href="#" className="instagram" target="_blank"></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-text__links">
            <div>{currentYear}</div>
            <div>|</div>
            <div>
              <a href="#">{t("privacyPolicy")}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
