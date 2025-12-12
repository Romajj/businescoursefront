import React from "react";
import { useClickAway } from "react-use";
import { useTranslation } from "react-i18next";

interface SelectorItem {
  key: string;
  value: string;
}

export interface CustomSelectorProps {
  items: SelectorItem[];
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

const CustomSelector = (props: CustomSelectorProps) => {
  const { items, value, placeholder, onChange } = props;
  const [isOpen, setIsOpen] = React.useState(false);
  const ref = React.useRef(null);
  const { t } = useTranslation();

  const selectedItem = items.find((item) => item.key === value);

  const handleOnChange = (item: SelectorItem) => {
    onChange?.(item.key);
  };

  useClickAway(ref, () => setIsOpen(false));

  return (
    <div
      ref={ref}
      className="select-container"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="select">
        <div className="selected">{t(selectedItem?.value ?? "")}</div>
        {isOpen && (
          <div className="options">
            {items.map((item) => (
              <div key={item.key} onClick={() => handleOnChange(item)}>
                {t(item.value)}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomSelector;
