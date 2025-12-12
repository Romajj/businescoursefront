import { FileModel, FileStatusEnum } from "@/api/apiModels";

export function getBase64(file: any): Promise<string> {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = (error) => {
      reject(error);
    };
  });
}

export const getFileSrc = (
  value: File | string | undefined,
  language?: string
) => {
  if (!value) {
    return "";
  }
  if (typeof value === "string") {
    const params = new URLSearchParams({ url: value });
    if (language) {
      params.append("language", language);
    }
    return `${
      process.env.NEXT_PUBLIC_BACKEND_URL
    }/api/file/?${params.toString()}`;
  }
  if (value instanceof File) {
    return URL.createObjectURL(value);
  }
  return "";
};

export const normalizePath = (path: string) => path.replace(/\\/g, "/");

export const getFileName = (value: string | File) => {
  if (typeof value === "string") {
    const fileName = normalizePath(value).split("/").pop() || "";

    return fileName.split("_").slice(1).join("_");
  }
  return value.name;
};

export const mapFile = async (
  file: File | string,
  hasPrevious: boolean = false
): Promise<FileModel> => {
  if (typeof file === "string") return { base64: undefined, name: file };

  if (!(file instanceof File)) {
    return file as FileModel;
  }

  const base64File = await getBase64(file);
  return {
    base64: base64File,
    name: file.name,
    fileStatus: hasPrevious ? FileStatusEnum.Updated : FileStatusEnum.Created,
  };
};
