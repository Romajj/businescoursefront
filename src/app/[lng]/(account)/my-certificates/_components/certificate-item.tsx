import React from "react";
import FilledButton from "@/app/_components/buttons/filled-button";
import { useTranslation } from "react-i18next";
import { getFileSrc } from "@/helpers/file.helper";

export interface CertificateItemProps {
  title: string;
  previewImage?: string;
}

const CertificateItem = (props: CertificateItemProps) => {
  const { title, previewImage="/img/course-preview.png" } = props
  const {t} = useTranslation(["translation", "course"]);
  const fileSrc = getFileSrc(previewImage);
  return (
    <div className="course-card certificates-item">
      <div className="preview-media">
        <div className="img-container">
          <img src={fileSrc} alt={title} />
        </div>
        <div className="size-icon">
          <img src="/img/icons/account/search-black.svg" alt="icon" />
        </div>
      </div>

      <div className="title">
        <h3>{t(`course:${title}`)}</h3>
      </div>
      <FilledButton title={"general.download"} href={fileSrc} />
    </div>
  );
};

export default CertificateItem;