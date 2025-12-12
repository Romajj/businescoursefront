import { useState, useEffect, useMemo } from "react";
import PopularCategories from "./popular-categories";
import DesktopCategoryFilter from "./category-filter/desktop-category-filter";
import { useRouter } from "next/navigation";
import { useGetCoursesPaginatedQuery } from "@/api/userCoursesApi/userCoursesApi";
import CourseList, { Course } from "./course-list/course-list";
import { CatalogueCourse } from "@/api/userCoursesApi/userCoursesModels";
import CategoryFilterModal from "./category-filter/category-filter.modal";
import { useMediaQuery } from "react-responsive";
import { useAppDispatch } from "@/store/store";
import { closeModal, showModal } from "@/modals/store/modal.store";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

// Default pagination values
const DEFAULT_PAGE = 1;
const DEFAULT_COUNT = 1;

const CatalogueBlock = () => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const router = useRouter();
  const { t } = useTranslationWrapper();
  const isDesktop = useMediaQuery({ minWidth: 991 });

  const dispatch = useAppDispatch();
  // State for pagination
  const [currentPage, setCurrentPage] = useState(DEFAULT_PAGE);
  const itemsPerPage = DEFAULT_COUNT;

  // State to accumulate courses from multiple pages
  const [accumulatedCourses, setAccumulatedCourses] = useState<
    CatalogueCourse[]
  >([]);

  // Get courses using RTK Query with pagination and filtering
  const {
    data: coursesResponse,
    isLoading,
    isFetching,
    refetch,
  } = useGetCoursesPaginatedQuery({
    page: currentPage,
    count: itemsPerPage,
    categoryIds:
      selectedCategoryIds.length > 0 ? selectedCategoryIds : undefined,
  });

  // When coursesResponse changes, update accumulatedCourses
  useEffect(() => {
    if (coursesResponse?.items) {
      if (currentPage === DEFAULT_PAGE) {
        // First page or after filter reset: replace
        setAccumulatedCourses(coursesResponse.items);
      } else {
        // Otherwise, append new courses to existing ones without duplicates
        const existingIds = new Set(
          accumulatedCourses.map((course) => course.id)
        );
        const newCourses = coursesResponse.items.filter(
          (course) => !existingIds.has(course.id)
        );

        setAccumulatedCourses((prev) => [...prev, ...newCourses]);
      }
    }
  }, [coursesResponse, currentPage]);

  // Transform backend course data to format needed by CourseList component
  // Use useMemo to avoid unnecessary re-calculations
  const transformedCourses = useMemo(() => {
    // Create a map of course IDs to avoid duplicates
    const courseMap = new Map<string, Course>();

    accumulatedCourses.forEach((course) => {
      if (!courseMap.has(course.id)) {        courseMap.set(course.id, {
          id: course.id,
          title: course.titleKey,
          category: course.categoryKey,
          isFavorite: favorites.has(course.id),
          rating: course.averageRating || 0, // Use actual rating from API
          author: {
            image: "/img/author.png", // Default image if not provided by API
            name: "Elisa Atkins", // Default author if not provided by API
            description: "lorem ipsum", // Default description if not provided by API
          },
        });
      }
    });

    return Array.from(courseMap.values());
  }, [accumulatedCourses, favorites]);

  const handleApplyFilter = (categoryIds: string[]) => {
    setSelectedCategoryIds(categoryIds);
    // Reset to first page when applying new filters
    setCurrentPage(DEFAULT_PAGE);
  };

  const handleResetFilter = () => {
    setSelectedCategoryIds([]);
    setCurrentPage(DEFAULT_PAGE);
  };

  const handlePopularCategoryClick = (categoryId: string, text: string) => {
    // Set just this one category as selected
    setSelectedCategoryIds([categoryId]);

    // Reset to first page
    setCurrentPage(DEFAULT_PAGE);

    // Scroll to filter section
    setTimeout(() => {
      const filterElement = document.querySelector(".filter");
      if (filterElement) {
        filterElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 0);
  };

  const handleToggleFavorite = (courseId: string) => {
    setFavorites((prevFavorites) => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(courseId)) {
        newFavorites.delete(courseId);
      } else {
        newFavorites.add(courseId);
      }
      return newFavorites;
    });
  };

  const handleCourseClick = (courseId: string) => {
    router.push(`/catalogue/${courseId}`);
  };

  const handleLoadMore = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  const handleOpenModal = () => {
    dispatch(
      showModal(
        <CategoryFilterModal
          selectedCategoryIds={selectedCategoryIds}
          onApplyFilter={(ids) => {
            handleApplyFilter(ids);
            handleCloseModal();
          }}
          onResetFilter={() => {
            handleResetFilter();
            handleCloseModal();
          }}
        />
      )
    );
  };

  const handleCloseModal = () => {
    dispatch(closeModal());
  };

  // Get total from API response or use a default
  const totalCoursesCount = coursesResponse?.totalItems || 0;

  // Calculate if there are more courses to load
  const hasMoreCoursesToLoad = accumulatedCourses.length < totalCoursesCount;

  return (
    <section className="course-catalog-block">
      <div className="container">
        <div className="section-content">
          <h2>{t("catalogue.catalogue_block.our_course")}</h2>
          <PopularCategories
            onCategoryClick={handlePopularCategoryClick}
            maxCategories={8}
          />

          <div className="filter-and-list-of-courses">
            {isDesktop && (
              <DesktopCategoryFilter
                selectedCategoryIds={selectedCategoryIds}
                onApplyFilter={handleApplyFilter}
                onResetFilter={handleResetFilter}
              />
            )}

            <CourseList
              courses={transformedCourses}
              onCourseClick={handleCourseClick}
              onToggleFavorite={handleToggleFavorite}
              totalCoursesCount={totalCoursesCount}
              isLoading={isLoading || isFetching}
              onLoadMore={handleLoadMore}
              hasMoreToLoad={hasMoreCoursesToLoad}
              handleOpenModal={handleOpenModal}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CatalogueBlock;
