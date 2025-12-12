import { useFileInputContext } from "@/context/file-input.context";
import { InputHTMLAttributes } from "react";

interface FileInputProps extends Pick<InputHTMLAttributes<HTMLInputElement>, "accept"> {
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

const FileInput = (props: FileInputProps) => {
  const { onChange, accept } = props;
  const { fileInputRef } = useFileInputContext();
  return (
    <input
      ref={fileInputRef}
      className="none"
      type="file"
      hidden
      onChange={onChange}
      accept={accept}
    />
  );
};
export default FileInput;
