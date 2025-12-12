import React from "react";
import "../../../../public/css/general.css";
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
  const { t } = useTranslation();

  return (
    <div className="select-container">
      <select
        
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {placeholder && (
          <option value="" disabled>
            {t(placeholder)}
          </option>
        )}
        {items.map((item) => (
          <option key={item.key} value={item.key}>
            {t(item.value)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomSelector;
