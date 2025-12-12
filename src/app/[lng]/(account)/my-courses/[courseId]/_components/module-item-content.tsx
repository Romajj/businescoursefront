"use client";
import { useAddModuleCommentMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useVideoPlayer } from "@/hooks/useVideoPlayer";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { debounce } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback } from "react";

export interface ModuleItemContentProps {
  id: string;
  videoSrc: string;
  comment: string;
  index?: number;
}

const ModuleItemContent = (props: ModuleItemContentProps) => {
  const { id, videoSrc, comment, index } = props;
  const { t } = useTranslationWrapper();
  const router = useRouter();
  const pathName = usePathname();
  const [addModuleComment] = useAddModuleCommentMutation();
  
  const { 
    videoRef, 
    duration, 
    handleLoadedMetadata, 
    handleTimeUpdate,
    handleEnded,
    handlePlay,
    handlePause 
  } = useVideoPlayer({
    autoPlay: true,
    loop: true
  });

  const debouncedAddComment = useCallback(
    debounce((comment: string) => {
      addModuleComment({ moduleId: id, comment });
    }, 1000),
    [addModuleComment, id]
  );

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    debouncedAddComment(e.target.value);
  };

  const handleNavigate = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    router.push(`${pathName}/${id}?index=${index?.toString()}`);
  };

  return (
    <div className="content grid-1-2" onClick={handleNavigate}>
      <div className="img-container" style={{ flex: 3 }}>
        <video
          src={videoSrc}
          ref={videoRef}
          autoPlay
          loop
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          onPlay={handlePlay}
        />
        <img
          src="/img/icons/account/pause-icon.svg"
          className="pause"
          alt="Pause"
          onClick={handlePause}
        />
        <div className="time">{`${Math.floor(duration / 60)} ${t(
          "single_course.module_minutes"
        )}`}</div>
      </div>
      <div className="comment" style={{ flex: 2, alignSelf: "stretch" }}>
        <textarea
          defaultValue={comment}
          placeholder={t("single_course.leave_comment")}
          style={{ height: "100%" }}
          onChange={handleCommentChange}
          onClick={(e) => e.stopPropagation()}
        ></textarea>
      </div>
    </div>
  );
};

export default ModuleItemContent;
