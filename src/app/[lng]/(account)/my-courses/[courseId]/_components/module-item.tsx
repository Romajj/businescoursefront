"use client";
import React from "react";
import ModuleItemContent, {
  ModuleItemContentProps,
} from "./module-item-content";
import { useTranslation } from "react-i18next";
import { getFileSrc } from "@/helpers/file.helper";

export interface ModuleItemProps extends ModuleItemContentProps{
  id: string;
  index?: number;
  titleKey: string;
  open?: boolean;
  isCompleted?: boolean;
  onClick?: () => void;
}

const ModuleItem = (props: ModuleItemProps) => {
  const { id, index, titleKey, open, isCompleted, onClick, videoSrc, comment } = props;
  const {t} = useTranslation();
  return (
    <div className={`module ${open ? "open" : ""}`} onClick={onClick}>
      <div className="module__title-wrap">
        <div className="title">
          <span>{index}.</span>
          <h3>{t(`module:${titleKey}`)}</h3>
        </div>
        <div className="icons">
          {open && (
            <img src="/img/icons/account/pause-icon.svg" alt="Pause Icon" />
          )}
          {isCompleted && (
            <img src="/img/icons/account/success-icon.svg" alt="Success Icon" />
          )}
          <img
            src="/img/icons/arrow-down-black.svg"
            className="arrow"
            alt="Arrow"
          />
        </div>
      </div>
      {open && <ModuleItemContent id={id} index={index} videoSrc={getFileSrc(t(`module:${videoSrc}`))} comment={comment}/>}
    </div>
  );
};

export default ModuleItem;
