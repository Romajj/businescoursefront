import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslation } from "react-i18next";

export interface CounterItem {
  number: string;
  text: LocalizationKeys;
}

interface CounterItemsProps {
  items: CounterItem[];
}

const CounterItems = (props: CounterItemsProps) => {
  const { items } = props;
  const { t } = useTranslation();
  return (
    <div className="counter-items">
      {items.map((item, index) => (
        <div key={index} className="counter-item">
          <div className="counter-item__number">{item.number}</div>
          <div className="counter-item__text text-gray">{t(item.text)}</div>
        </div>
      ))}
    </div>
  );
};

export default CounterItems;
