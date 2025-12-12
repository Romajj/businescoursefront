import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
interface BaseBannerProps {
    className?: string;
    children?: React.ReactNode;
}
const BaseBanner = (props: BaseBannerProps) => {
    const { className, children } = props;
  const { t } = useTranslationWrapper();
  return (
    <div className={`banner ${className}`}>
      <div className="banner__content">
        <h3>{t("banner.title")}</h3>
        <div className="banner__text">
          <p>
            {t("banner.description")}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default BaseBanner;
