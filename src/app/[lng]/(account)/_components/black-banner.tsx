import LongArrowButton from "@/app/_components/buttons/long-arrow-button";
import CustomRating from "@/app/_components/common/rating";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const BlackBanner = () => {
  const { t } = useTranslationWrapper();
  return (
    <div className="banner course-banner black none">
      <div className="banner__content">
        <h3>{t("banner.title")}</h3>
        <div className="banner__text">
          <p>
            {t(
              "banner.description"
            )}
          </p>
        </div>
      </div>
      <div className="course-banner__card">
        <div className="course-card">
          <div className="preview-media">
            <div className="img-container">
              <img src="/img/course-preview.png" alt="" />
            </div>
            <div className="category">
              <span>PEOPLE MANAGEMENT</span>
            </div>
          </div>
          <h3>Excepteur sint occaecat</h3>

          <CustomRating rating={4.5} />

          <div className="buy-info">
            <div className="price sale">
              <div className="old-price">$50.00</div>
              <div className="sale-price">$42.00</div>
            </div>
            <div>
              <LongArrowButton title="general.more"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlackBanner;
