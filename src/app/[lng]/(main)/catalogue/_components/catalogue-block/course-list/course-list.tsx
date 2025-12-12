import React, { useState } from "react";
import CourseItem, { AuthorInfo } from "./course-item";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

export interface Course {
  id: string;
  title: string;
  category: string;
  isFavorite?: boolean;
  rating?: number;
  author: AuthorInfo;
}

export interface CourseListProps {
  courses: Course[];
  onCourseClick?: (courseId: string) => void;
  onToggleFavorite?: (courseId: string) => void;
  totalCoursesCount?: number;
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMoreToLoad?: boolean;
  handleOpenModal?: () => void;
}

const CourseList = (props: CourseListProps) => {
  const { 
    courses,
    onCourseClick,
    onToggleFavorite,
    totalCoursesCount = 0,
    isLoading = false,
    onLoadMore,
    hasMoreToLoad = false,
    handleOpenModal,
  } = props;
  const {t} = useTranslationWrapper();
  // Calculate displayed courses range for the counter
  const startRange = courses.length > 0 ? 1 : 0;
  const endRange = courses.length;
  const totalCount = totalCoursesCount || courses.length;

  return (
    <div className="list-of-courses">
      <div className="flex-between">
        <div className="number-of-courses">
          {isLoading && courses.length === 0 ? "" : t("catalogue.catalogue_block.courses_shown", {from: startRange, to: endRange, total: totalCount})}
        </div>
        <img src="/img/icons/filter.svg" className="filter-icon" onClick={handleOpenModal}/>
      </div>

      <div className="list-of-courses__items grid-3">
        {courses.map(course => (
          <CourseItem
            key={course.id}
            {...course}
            onClick={() => onCourseClick && onCourseClick(course.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        
        {!isLoading && courses.length === 0 && (
          <div className="list-of-courses__empty">
            <div className="empty-message">{t("catalogue.catalogue_block.not_found")}</div>
          </div>
        )}
      </div>

      {hasMoreToLoad && (
        <a 
          href="#" 
          className={`btn filled-btn more-btn ${isLoading ? 'loading' : ''}`} 
          onClick={(e) => {
            e.preventDefault();
            if (!isLoading && onLoadMore) onLoadMore();
          }}
        >
          {t("catalogue.catalogue_block.show_more")}
        </a>
      )}
    </div>
  );
};

export default CourseList;