import React from "react";
import FilledButton from "@/app/_components/buttons/filled-button";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import ImageBackend from "@/app/_components/common/image-backend";

export interface MyCourseItemProps {
  id: string;
  imageUrl?: string;
  category?: string;
  modulesCount: number;
  completedModulesCount: number;
  title: string;
}

const MyCourseItem = (props: MyCourseItemProps) => {
  const {
    id,
    imageUrl = "/img/course-preview.png",
    category = "PEOPLE MANAGEMENT",
    title,
    modulesCount,
    completedModulesCount,
  } = props;
  const { t } = useTranslation(["translation", "course", "category"]);
  const router = useRouter();
  const progress = (completedModulesCount / modulesCount) * 100;

  return (
    <div className="course-card">
      <div className="preview-media">
        <div className="img-container">
          <ImageBackend fileName={t(`course:${imageUrl}`)} />
        </div>
        <div className="category">
          <span>{t(`category:${category}`)}</span>
        </div>
        <div
          className="progress"
          style={{ width: `${progress.toFixed}%` }}
        ></div>
      </div>
      <h3>{t(`course:${title}`)}</h3>
      <div className="how-many-passed">
        <img
          src="/img/icons/account/video-main-gradient.svg"
          alt="video icon"
        />
        <span>
          {t("account.courses.videos_completed", {
            completed: completedModulesCount,
            total: modulesCount,
          })}
        </span>
      </div>
      <FilledButton
        title={"general.continue"}
        onClick={() => router.push(`/my-courses/${id}`)}
      />
    </div>
  );
};

export default MyCourseItem;
