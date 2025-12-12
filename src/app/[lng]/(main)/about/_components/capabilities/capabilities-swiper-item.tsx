import { useTranslation } from "react-i18next";

export interface CapabilityItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

interface CapabilitiesSwiperItemProps {
  item: CapabilityItem;
}

const CapabilitiesSwiperItem = (props: CapabilitiesSwiperItemProps) => {
  const { item } = props;
  const { t } = useTranslation();

  return (
    <div className="slider__item">
      <div className="img-container">
        <img src={item.image} alt={t(item.title)} />
      </div>
      <div className="description">
        <h3>{t(item.title)}</h3>
        <p>{t(item.description)}</p>
      </div>
    </div>
  );
};

export default CapabilitiesSwiperItem;