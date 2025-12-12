import { getFileSrc } from "@/helpers/file.helper";
import React from "react";
import { useTranslation } from "react-i18next";

export enum MediaEnum {
  VIDEO = "video",
  IMAGE = "image",
}

export interface MediaModel {
  src: string;
  type: MediaEnum;
  label: string;
}

function GetMediaComponent(type: MediaEnum, src: string) {
  switch (type) {
    case MediaEnum.VIDEO:
      return <video src={src} autoPlay muted loop />;
    case MediaEnum.IMAGE:
      return <img src={src} alt="" />;
    default:
      return <></>;
  }
}

const PreviewMedia = (props: MediaModel) => {
  const { src, type, label } = props;
  const {t} = useTranslation(["translation", "course", "category"]);

  return (
    <div className="preview-media">
      <div className="img-container">{GetMediaComponent(type, getFileSrc(t(src)))}</div>
      <div className="category">
        <span>{t(label)}</span>
      </div>
    </div>
  );
};

export default PreviewMedia;
