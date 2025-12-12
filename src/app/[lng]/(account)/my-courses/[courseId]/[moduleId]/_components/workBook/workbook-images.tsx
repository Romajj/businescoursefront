import { FileModel, FileStatusEnum } from "@/api/apiModels";
import { useCreateOrUpdateWorkBookMutation } from "@/api/userCoursesApi/userCoursesApi";
import { getFileSrc, mapFile } from "@/helpers/file.helper";
import { useParams } from "next/navigation";

interface WorkbookImagesProps {
  fileNames?: FileModel[];
}

const WorkbookImages = (props: WorkbookImagesProps) => {
  const { fileNames } = props;
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const [createOrUpdateWorkBook] = useCreateOrUpdateWorkBookMutation();

  const handleDelete = async (fileName: string) => {
    if (!fileNames) return;
    const file = fileNames.find((f) =>
      typeof f === "string" ? f === fileName : f.name === fileName
    );

    if (!file) return;
    const updatedFile: FileModel =
      typeof file === "string"
        ? { name: file, fileStatus: FileStatusEnum.Deleted }
        : { ...file, fileStatus: FileStatusEnum.Deleted };

    createOrUpdateWorkBook({
      courseId,
      moduleId,
      file: updatedFile,
    }).unwrap();
  };
  return (
    <div className="images">
      {fileNames?.map((file) => {
        const fileName = typeof file === "string" ? file : file.name;
        return (
          <div className="img-container" key={fileName}>
            <img src={getFileSrc(fileName)} alt="Workbook" />
            <img
              src="/img/icons/account/delete-gray.svg"
              className="delete"
              alt="delete"
              onClick={() => handleDelete(fileName)}
              style={{ cursor: "pointer" }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default WorkbookImages;
