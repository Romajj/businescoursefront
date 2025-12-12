import React from "react";
import { createContext, ReactNode, useContext } from "react";

const useFileInput = () => {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  return {
    fileInputRef,
  };
};

type FileInputContextType = ReturnType<
  typeof useFileInput
> | null;
const FileInputContext =
  createContext<FileInputContextType>(null);

export const FileInputContextProvider = (props: {
  children: ReactNode;
}) => {
  return (
    <FileInputContext.Provider value={useFileInput()}>
      {props.children}
    </FileInputContext.Provider>
  );
};

export const useFileInputContext = () => {
  const useFileInput = useContext(FileInputContext);
  return { ...useFileInput };
};
