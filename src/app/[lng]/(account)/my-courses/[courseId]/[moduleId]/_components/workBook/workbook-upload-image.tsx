import { FileModel } from "@/api/apiModels";
import { useCreateOrUpdateWorkBookMutation } from "@/api/userCoursesApi/userCoursesApi";
import FileInput from "@/app/_components/form/upload-file/file-input";
import { mapFile } from "@/helpers/file.helper";
import useFileInput from "@/hooks/useFileUpload";
import { useParams } from "next/navigation";

interface WorkBookUploadImageProps {
  fileNames?: FileModel[];
}

const WorkBookUploadImage = (props: WorkBookUploadImageProps) => {
  const { fileNames } = props;
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const [createOrUpdateWorkBook] = useCreateOrUpdateWorkBookMutation();
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const mappedFile = await mapFile(file, false);

      createOrUpdateWorkBook({
        courseId,
        moduleId,
        file: mappedFile,
      }).unwrap();
    }
  };

  const { fileInputClick } = useFileInput(handleFileChange, "image/*");

  return (
    <>
      <img
        src="/img/icons/account/camera-black.svg"
        className="upload-img"
        onClick={fileInputClick}
        style={{ cursor: "pointer" }}
        alt="upload"
      />
    </>
  );
};

export default WorkBookUploadImage;
