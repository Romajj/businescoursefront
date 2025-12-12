import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "@/store/store";
import qs from 'query-string';

export const createBaseQueryConfig = (endpoint: string) =>
  fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api${endpoint}`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.token;
      headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
    paramsSerializer: (params) => {
      return qs.stringify(params, { 
        arrayFormat: 'none',
        skipNull: true,
        skipEmptyString: true
      });
    },
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
