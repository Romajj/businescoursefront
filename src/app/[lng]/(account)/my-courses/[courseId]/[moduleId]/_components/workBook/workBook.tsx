import WorkbookImages from "./workbook-images";
import WorkBookComment from "./workbook-comment";
import WorkBookUploadImage from "./workbook-upload-image";
import WorkBookDownload from "./workbook-download";
import { useGetWorkBookQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useParams } from "next/navigation";

const WorkBook = () => {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const { data: workBook } = useGetWorkBookQuery({ courseId, moduleId });

  return (
    <div className="workbook">
      <div className="content">
        <h3>Lorem ipsum</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna consectetur
          adipiscing elit.
        </p>
      </div>
      <WorkbookImages fileNames={workBook?.fileNames} />
      <div className="editor">
        <WorkBookComment comment={workBook?.comment} />
        <WorkBookUploadImage fileNames={workBook?.fileNames} />
        <WorkBookDownload fileNames={workBook?.fileNames} />
      </div>
    </div>
  );
};

export default WorkBook;
