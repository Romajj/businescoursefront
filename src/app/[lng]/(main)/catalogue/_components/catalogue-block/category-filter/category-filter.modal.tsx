"use client";

import React from "react";
import DesktopCategoryFilter, {
  DesktopCategoryFilterProps,
} from "./desktop-category-filter";
import "../../../../../../../../public/css/popup.css";
import Modals from "@/modals/modals";

interface CategoryFilterModalProps extends DesktopCategoryFilterProps {
}

const CategoryFilterModal = ({
  selectedCategoryIds,
  onApplyFilter,
  onResetFilter,
}: CategoryFilterModalProps) => {

  const handleApplyFilter = (ids: string[]) => {
    onApplyFilter?.(ids);
  };

  const handleResetFilter = () => {
    onResetFilter?.();
  };

  return (
    <Modals popupClassName="filter-popup">
      <DesktopCategoryFilter
        selectedCategoryIds={selectedCategoryIds}
        onApplyFilter={handleApplyFilter}
        onResetFilter={handleResetFilter}
      />
    </Modals>
  );
};

export default CategoryFilterModal;
