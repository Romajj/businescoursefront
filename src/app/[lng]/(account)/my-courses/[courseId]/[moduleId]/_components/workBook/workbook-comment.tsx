import { useCreateOrUpdateWorkBookMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { debounce } from "@mui/material";
import { useParams } from "next/navigation";
import { useCallback } from "react";

interface WorkBookCommentProps {
  comment?: string;
}

const WorkBookComment = (props: WorkBookCommentProps) => {
  const { comment } = props;
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const [createOrUpdateWorkBook] = useCreateOrUpdateWorkBookMutation();
  const { t } = useTranslationWrapper();
  const debouncedUpdateComment = useCallback(
    debounce((newComment: string) => {
      createOrUpdateWorkBook({
        courseId,
        moduleId,
        comment: newComment,
      }).unwrap();
    }, 1000),
    [moduleId, createOrUpdateWorkBook]
  );

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    debouncedUpdateComment(e.target.value);
  };
  return (
    <textarea
      placeholder={t("single_course.leave_comment")}
      defaultValue={comment}
      onChange={handleCommentChange}
    ></textarea>
  );
};

export default WorkBookComment;
