'use client';

import React, { useState, useEffect } from "react";
import CategoryFilterItem from "./category-filter-item";
import { useGetCategoriesQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useTranslation } from "react-i18next";

export interface CategoryItem {
  id: string;
  label: string;
  isSelected?: boolean;
  subItems?: SubCategoryItem[];
}

export interface SubCategoryItem {
  id: string;
  label: string;
  isSelected?: boolean;
}

export interface DesktopCategoryFilterProps {
  selectedCategoryIds?: string[];
  onApplyFilter?: (selectedCategoryIds: string[]) => void;
  onResetFilter?: () => void;
}

const DesktopCategoryFilter = ({ selectedCategoryIds = [], onApplyFilter, onResetFilter }: DesktopCategoryFilterProps) => {
  const { data: apiCategories, isLoading } = useGetCategoriesQuery();
  const { t } = useTranslation(["translation", "category"]);
  // Local state until apply
  const [localSelectedIds, setLocalSelectedIds] = useState<string[]>(selectedCategoryIds);

  // Whenever selectedCategoryIds prop changes (e.g. reopening modal), reset local state
  useEffect(() => {
    setLocalSelectedIds(selectedCategoryIds);
  }, [selectedCategoryIds]);

  // Toggle category selection locally
  const handleCategoryChange = (categoryId: string) => {
    setLocalSelectedIds(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Reset all selections locally
  const handleReset = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocalSelectedIds([]);
    onResetFilter?.();
  };

  // Apply filters and close
  const handleApply = (e: React.MouseEvent) => {
    e.preventDefault();
    onApplyFilter?.(localSelectedIds);
  };

  // Render list using controlled selectedCategoryIds
  if (isLoading) {
    return <div className="filter"><div className="loading">Loading categories...</div></div>;
  }

  return (
    <div className="filter">
      <h3>{t("catalogue.catalogue_block.categories")}</h3>
      <form>
        <ul className="list-of-categories">
          {apiCategories?.map(category => (
            <CategoryFilterItem
              key={category.id}
              id={category.id}
              label={category.nameKey}
              isSelected={localSelectedIds.includes(category.id)}
              onChange={handleCategoryChange}
              labelIsTranslationKey
            />
          ))}
        </ul>

        <div className="btns">
          <a href="#" className="btn filled-btn" onClick={handleApply}>
            {t("general.apply")}
          </a>
          <a href="#" className="btn empty-btn" onClick={handleReset}>
            {t("general.reset")}
          </a>
        </div>
      </form>
    </div>
  );
};

export default DesktopCategoryFilter;