import React from "react";
import { FieldPath, FieldValues, Path, PathValue } from "react-hook-form";
import { FormSection } from "../formSection";
import { FileInputContextProvider } from "@/context/file-input.context";
import FileInput from "./file-input";

export interface BaseUploadFileFormProps<TFieldValues extends FieldValues> {
  name: FieldPath<TFieldValues>;
  handleOnChange: (event: any, onChange: any) => Promise<void>;
  renderChildren: (
    value: PathValue<TFieldValues, Path<TFieldValues>>
  ) => React.ReactNode;
  blockClassName?: string;
}

const BaseUploadFileForm = <TFieldValues extends FieldValues>(
  props: BaseUploadFileFormProps<TFieldValues>
) => {
  const { name, blockClassName, handleOnChange, renderChildren } = props;
  return (
    <FileInputContextProvider>
      <FormSection<TFieldValues>
        name={name}
        blockClassName={blockClassName}
        render={({ field: { onChange, value } }) => {
          return (
            <>
              {renderChildren(value)}
              <FileInput
                onChange={(event) => handleOnChange(event, onChange)}
              />
            </>
          );
        }}
      />
    </FileInputContextProvider>
  );
};

export default BaseUploadFileForm;
