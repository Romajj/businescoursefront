import { useGetFileQuery } from "@/api/filesApi/files.api";
import { getFileSrc, getFileName } from "@/helpers/file.helper";
import { useTranslation } from "react-i18next";

const useGetFile = (url: string) => {
  const { i18n } = useTranslation();
  const { data, isError } = useGetFileQuery({
    url: url,
    language: i18n.language,
  });
  if (isError || !data) return { fileSrc: null, fileName: null };

  const fileSrc = getFileSrc(data.filename);
  const fileName = getFileName(data.filename);
  return { fileSrc, fileName };
};

export default useGetFile;
