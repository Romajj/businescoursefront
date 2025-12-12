import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQueryConfig } from "@/api/api";
import {
  AddUserBody,
  CreateRecoveryCodeRequest,
  Feedback,
  GetUserByIdResponse,
  LoginRequest,
  PatchUserRequest,
  Profile,
  Questionary,
  SendEmailVerificationRequest,
} from "@/api/userApi/userModels";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: createBaseQueryConfig("/users"),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    login: builder.mutation<string, LoginRequest>({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
    }),
    createUser: builder.mutation<string, AddUserBody>({
      query: (body) => ({
        url: "/",
        method: "POST",
        body: body,
      }),
    }),
    createRecoveryCode: builder.mutation<void, CreateRecoveryCodeRequest>({
      query: (body) => ({
        url: `/recovery-code`,
        method: "POST",
        body: body,
      }),
    }),
    checkRecoveryCode: builder.mutation<boolean, string>({
      query: (code) => ({
        url: `/check-recovery-code`,
        method: "POST",
        body: JSON.stringify(code),
      }),
    }),
    sendEmailVerification: builder.mutation<void, SendEmailVerificationRequest>({
      query: (body) => ({
        url: `/send-verification`,
        method: "POST",
        body: body,
      }),
    }),
    patchUser: builder.mutation<null, PatchUserRequest>({
      query: ({ id, patches }) => ({
        url: `/patch`,
        method: "PATCH",
        body: patches,
        params: { id },
      }),
      invalidatesTags: ["Users"],
    }),
    createResetToken: builder.mutation<string, string>({
      query: (email) => ({
        url: `/reset-token`,
        method: "POST",
        body: JSON.stringify(email),
      }),
    }),
    getUserById: builder.query<GetUserByIdResponse, string>({
      query: (id) => ({
        url: `/${id}`,
        method: "GET",
      }),
      providesTags: ["Users"],
    }),
    createQuestionary: builder.mutation<void, Questionary>({
      query: (data) => ({
        url: `/questionary`,
        method: "POST",
        body: data,
      }),
    }),
    updateProfile: builder.mutation<void, Profile>({
      query: (data) => ({
        url: `/profile`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Users"],
    }),
    addFeedback: builder.mutation<void, Feedback>({
      query: (data) => ({
        url: `/feedback`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useCreateUserMutation,
  useCheckRecoveryCodeMutation,
  useCreateRecoveryCodeMutation,
  useSendEmailVerificationMutation,
  usePatchUserMutation,
  useCreateResetTokenMutation,
  useGetUserByIdQuery,
  useCreateQuestionaryMutation,
  useUpdateProfileMutation,
  useAddFeedbackMutation,
} = userApi;
