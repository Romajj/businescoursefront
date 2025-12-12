import React from "react";
import { useTranslation } from "react-i18next";

export interface CategoryFilterSubItemProps {
  id: string;
  label: string;
  isSelected?: boolean;
  onChange?: (id: string) => void;
  labelIsTranslationKey?: boolean;
}

const CategoryFilterSubItem = (props: CategoryFilterSubItemProps) => {
  const { id, label, isSelected, onChange, labelIsTranslationKey = true } = props;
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
    </li>
  );
};

export default CategoryFilterSubItem;