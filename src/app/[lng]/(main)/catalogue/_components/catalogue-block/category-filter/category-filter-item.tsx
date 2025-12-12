import React from "react";
import { useTranslation } from "react-i18next";

export interface CategoryFilterItemProps {
  id: string;
  label: string;
  isSelected?: boolean;
  onChange?: (id: string) => void;
  children?: React.ReactNode;
  labelIsTranslationKey?: boolean;
}

const CategoryFilterItem = (props: CategoryFilterItemProps) => {
  const { id, label, isSelected, onChange, children, labelIsTranslationKey = true } = props;
  const { t } = useTranslation(["translation", "category"]);

  const handleChange = () => {
    if (onChange) {
      onChange(id);
    }
  };

  // If label is a translation key, use t() to translate it, otherwise display as is
  const displayLabel = labelIsTranslationKey ? t(`category:${label}`) : label;

  return (
    <li className={isSelected ? "selected" : ""}>
      <div className={`checkbox-wrap ${isSelected ? "checked" : ""}`}>
        <input
          type="checkbox"
          id={id}
          value={id}
          checked={isSelected}
          onChange={handleChange}
        />
        <label htmlFor={id}>{displayLabel}</label>
      </div>
      {children}
    </li>
  );
};

export default CategoryFilterItem;