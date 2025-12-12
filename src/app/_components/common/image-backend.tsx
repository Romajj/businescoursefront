import { getFileSrc } from "@/helpers/file.helper";

interface ImageBackendProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fileName?: string;
  fallbackSrc?: string;
}

const ImageBackend = (props: ImageBackendProps) => {
  const { fileName, fallbackSrc = "", ...rest } = props;
  return <img src={fileName ? getFileSrc(fileName) : fallbackSrc} {...rest} />;
};

export default ImageBackend;