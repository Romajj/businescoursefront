import { FileModel, FileStatusEnum } from "@/api/apiModels";
import { getFileSrc } from "@/helpers/file.helper";
import { PDFDocument } from "pdf-lib";
import workBook from "./workBook";

interface WorkBookDownloadProps {
  fileNames?: FileModel[];
}

const WorkBookDownload = (props: WorkBookDownloadProps) => {
  const { fileNames } = props;
  const handleDownloadAll = async () => {
    const pdfDoc = await PDFDocument.create();

    for (const file of fileNames || []) {
      const src =
        typeof file === "string"
          ? getFileSrc(file)
          : file.fileStatus === FileStatusEnum.Created && file.base64
          ? file.base64
          : getFileSrc(file.name);
      const res = await fetch(src);
      const imageBytes = await res.arrayBuffer();
      let embeddedImage;
      if (src.toLowerCase().endsWith(".png")) {
        embeddedImage = await pdfDoc.embedPng(imageBytes);
      } else {
        embeddedImage = await pdfDoc.embedJpg(imageBytes);
      }
      const { width, height } = embeddedImage.scale(1);
      const page = pdfDoc.addPage([width, height]);
      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width,
        height,
      });
    }

    const pdfBytes = await pdfDoc.save();
    // @ts-ignore
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = "combined.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <img
      src="/img/icons/account/download-main-color.svg"
      className="download-file"
      alt="download"
      onClick={handleDownloadAll}
    />
  );
};

export default WorkBookDownload;
