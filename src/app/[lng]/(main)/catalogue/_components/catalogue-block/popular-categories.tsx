import { useGetCategoriesQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useTranslation } from "react-i18next";
import { Category } from "@/api/userCoursesApi/userCoursesModels";

export interface PopularCategoryItemProps {
  id: string;
  imageSrc?: string;
  text: string;
}

interface PopularCategoryItemComponentProps extends PopularCategoryItemProps {
  onClick?: (categoryId: string, text: string) => void;
  textIsTranslationKey?: boolean;
}

const PopularCategoryItem = (props: PopularCategoryItemComponentProps) => {
  const {
    id,
    imageSrc = "/img/icons/courses-categories/business-management.svg",
    text,
    onClick,
    textIsTranslationKey = true
  } = props;
  const { t } = useTranslation(["translation", "category"]);

  const handleClick = () => {
    if (onClick && id) {
      onClick(id, text);
    }
  };

  // If text is a translation key, use t() to translate it, otherwise display as is
  const displayText = textIsTranslationKey ? t(`category:${text}`) : text;

  return (
    <div className="popular-categories__item" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="icon">
        <img src={imageSrc} alt="" />
      </div>
      <div className="text">{displayText}</div>
    </div>
  );
};

interface PopularCategoriesProps {
  onCategoryClick?: (categoryId: string, text: string) => void;
  maxCategories?: number;
}

// Helper function to get icon path based on category name
const getCategoryIconPath = (nameKey: string): string => {
  const lowerName = nameKey.toLowerCase();
  
  if (lowerName.includes('finance') || lowerName.includes('фінанс')) 
    return "/img/icons/courses-categories/finance.svg";
  if (lowerName.includes('english') || lowerName.includes('англ')) 
    return "/img/icons/courses-categories/english.svg";
  if (lowerName.includes('hr') || lowerName.includes('рекрут')) 
    return "/img/icons/courses-categories/hr.svg";
  if (lowerName.includes('sales') || lowerName.includes('продаж')) 
    return "/img/icons/courses-categories/sales.svg";
  if (lowerName.includes('business') || lowerName.includes('бізнес')) 
    return "/img/icons/courses-categories/business-management.svg";
  if (lowerName.includes('market') || lowerName.includes('маркет')) 
    return "/img/icons/courses-categories/marketing.svg";
  if (lowerName.includes('develop') || lowerName.includes('розроб')) 
    return "/img/icons/courses-categories/development.svg";
  if (lowerName.includes('design') || lowerName.includes('дизайн')) 
    return "/img/icons/courses-categories/design.svg";
  
  // Default icon
  return "/img/icons/courses-categories/business-management.svg";
};

const PopularCategories = (props: PopularCategoriesProps) => {
  const { onCategoryClick, maxCategories = 8 } = props;
  const { data: categories, isLoading, error } = useGetCategoriesQuery();
  const { t } = useTranslation(["translation", "category"]);

  if (isLoading) {
    return <div className="popular-categories grid-4 loading">{t("general.loading")}</div>;
  }

  if (error || !categories) {
    return null;
  }

  // Display only up to maxCategories
  const displayCategories = categories.slice(0, maxCategories);

  return (
    <div className="popular-categories grid-4">
      {displayCategories.map((category) => (
        <PopularCategoryItem 
          key={category.id}
          id={category.id}
          text={category.nameKey} // Use the translation key
          imageSrc={getCategoryIconPath(category.nameKey)}
          onClick={onCategoryClick}
          textIsTranslationKey={true}
        />
      ))}
    </div>
  );
};

export default PopularCategories;
