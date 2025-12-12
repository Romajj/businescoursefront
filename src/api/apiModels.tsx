export interface PaginatedResponse<T> {
  items: T[];
  totalPages: number;
  totalItems: number;
}

export interface AllResponse<T> {
  items: T[];
}
export enum FileStatusEnum{
  Created,
  Updated,
  Deleted
}
export interface FileModel{
  base64?: string
  name: string
  fileStatus?: FileStatusEnum
}

export interface DecodedToken {
  id: string;
  email: string;
  isResetToken: boolean;
}

export interface Patches<T> {
  op: "add" | "replace" | "remove" | "copy" | "move";
  path: `/${Lowercase<Extract<keyof T, string>>}`;
  value?: any;
}