import EmptyButton from "@/app/_components/buttons/empty-button";
import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

interface EmptyListBannerProps {
  title: LocalizationKeys;
  description: LocalizationKeys;
}

const EmptyListBanner = (props: EmptyListBannerProps) => {
  const { title, description } = props;
  const { t } = useTranslationWrapper();
  return (
    <div className="empty-list-banner">
      <div className="icon">
        <img src="/img/icons/account/empty-list.svg" />
      </div>
      <h3>{t(title)}</h3>
      <p>{t(description)}</p>
      <EmptyButton title="general.catalog" />
    </div>
  );
};

export default EmptyListBanner;
