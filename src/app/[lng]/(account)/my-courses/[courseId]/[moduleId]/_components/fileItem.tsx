import useGetFile from "@/hooks/useGetFile";
import { useTranslation } from "react-i18next";

interface FileItemProps {
  fileId: string;
}
const FileItem = (props: FileItemProps) => {
  const { fileId } = props;
  const { t, i18n } = useTranslation(["translation"]);
  const { fileSrc, fileName } = useGetFile(fileId);

  if (!fileSrc && !fileName) return null;
  return (
    <div className="materials__item">
      <div className="name">{fileName}</div>
      <div>
        <a href={fileSrc} className="btn filled-btn">
          {t("general.download")}
        </a>
      </div>
    </div>
  );
};

export default FileItem;
