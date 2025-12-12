import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQueryConfig } from "../api";
import { GetFileRequest, GetFileResult } from "./files.models";

export const filesApi = createApi({
  reducerPath: "filesApi",
  baseQuery: createBaseQueryConfig("/file"),
  tagTypes: ["Files"],
  endpoints: ({ query }) => ({
    getFile: query<GetFileResult, GetFileRequest>({
      query({ url, language }) {
        return {
          url: "/",
          method: "GET",
          params: { url, language },
          responseHandler: async (response) => {
            const contentDisposition = response.headers.get("content-disposition");
            let filename = "";
            if (contentDisposition) {
              const match = contentDisposition.match(/filename="?([^"]+)"?/);
              if (match && match[1]) {
                filename = match[1];
              }
            }
            return { filename };
          },
          cache: "no-cache",
        };
      },
      providesTags: [{ type: "Files", id: "LIST" }],
    }),
  }),
});

export const { useGetFileQuery } = filesApi;
