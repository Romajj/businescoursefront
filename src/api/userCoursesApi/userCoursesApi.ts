import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQueryConfig } from "@/api/api";
import {
  AddModuleCommentRequest,
  AddUserCourseRequest,
  AnswerCompletedCourseQuestionaryRequest,
  AnswerQuestionFreesRequest,
  AnswerQuestionTestRequest,
  AnswerStartCourseQuestionaryRequest,
  CatalogueCourse,
  Category,
  Course,
  CreateOrUpdateModulePlanStepsRequest,
  CreateOrUpdatePlanStepsRequest,
  CreateOrUpdateWorkBookRequest,
  DeleteModulePlanStepRequest,
  DeletePlanStepRequest,
  CompletePlanRequest,
  GetCertificatesRequest,
  GetCourseCatalogueByIdResponse,
  GetCoursesPaginatedRequest,
  GetModuleByIdRequest,
  GetQuestionFreesRequest,
  GetQuestionFreesResponse,
  GetQuestionTestsRequest,
  GetQuestionTestsResponse,
  GetUserPlansByModuleIdRequest,
  GetUserPlansByModuleIdResponse,
  GetUserPlansRequest,
  GetUserPlansResponse,
  GetWorkBookRequest,
  SubmitCourseReviewRequest,
  UserCourse,
  UserModule,
  UserModuleList,
  WorkBook,
  TestimonialItem,
  CertificateItem,
} from "@/api/userCoursesApi/userCoursesModels";
import { PaginatedResponse } from "../apiModels";

export const userCoursesApi = createApi({
  reducerPath: "userCoursesApi",
  baseQuery: createBaseQueryConfig("/users/courses"),
  tagTypes: [
    "Users",
    "Courses",
    "Module",
    "Plans",
    "TestResult",
    "WorkBook",
    "QuestionFree",
    "Categories",
    "Certificates",
  ],
  endpoints: (builder) => ({
    getUserCourses: builder.query<UserCourse[], void>({
      query: () => ({
        url: `/`,
        method: "GET",
      }),
      providesTags: ["Courses"]
    }),
    getCourseModules: builder.query<UserModuleList, string>({
      query: (courseId) => ({
        url: `/${courseId}/modules`,
        method: "GET",
      }),
      providesTags: ["Module", "TestResult", "QuestionFree", "Courses"],
    }),
    addModuleComment: builder.mutation<void, AddModuleCommentRequest>({
      query: (body) => ({
        url: `/modules/${body.moduleId}/comment`,
        method: "POST",
        body: body,
      }),
    }),
    getModuleById: builder.query<UserModule, GetModuleByIdRequest>({
      query: ({ courseId, moduleId }) => ({
        url: `/${courseId}/modules/${moduleId}`,
        method: "GET",
      }),
      providesTags: ["QuestionFree"],
    }),
    answerQuestionFrees: builder.mutation<void, AnswerQuestionFreesRequest>({
      query: (body) => ({
        url: `${body.courseId}/answer-question-frees`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["QuestionFree"],
    }),
    createOrUpdateModulePlanSteps: builder.mutation<
      void,
      CreateOrUpdateModulePlanStepsRequest
    >({
      query: (body) => ({
        url: `${body.courseId}/modules/${body.moduleId}/plan-steps`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Plans"],
    }),
    createOrUpdatePlanSteps: builder.mutation<
      void,
      CreateOrUpdatePlanStepsRequest
    >({
      query: (body) => ({
        url: `/plan-steps`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Plans"],
    }),
    deleteModulePlanStep: builder.mutation<void, DeleteModulePlanStepRequest>({
      query: (body) => ({
        url: `${body.courseId}/modules/${body.moduleId}/plan-steps/${body.planStepId}`,
        method: "DELETE",
        body: body,
      }),
      invalidatesTags: ["Plans"],
    }),
    deletePlanStep: builder.mutation<void, DeletePlanStepRequest>({
      query: (body) => ({
        url: `/plan-steps/${body.planStepId}`,
        method: "DELETE",
        body: body,
      }),
      invalidatesTags: ["Plans"],
    }),
    completePlan: builder.mutation<void, CompletePlanRequest>({
      query: (body) => ({
        url: `/plan-steps/${body.planId}/complete`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Plans"],
    }),
    getUserPlansByModuleId: builder.query<
      GetUserPlansByModuleIdResponse,
      GetUserPlansByModuleIdRequest
    >({
      query: ({ courseId, moduleId }) => ({
        url: `${courseId}/modules/${moduleId}/plan-steps`,
        method: "GET",
      }),
      providesTags: ["Plans"],
    }),
    getUserPlans: builder.query<GetUserPlansResponse, GetUserPlansRequest>({
      query: () => ({
        url: `/plan-steps`,
        method: "GET",
      }),
      providesTags: ["Plans"],
    }),
    answerQuestionTest: builder.mutation<void, AnswerQuestionTestRequest>({
      query: (body) => ({
        url: `${body.courseId}/modules/${body.moduleId}/answer-question-tests`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["TestResult", "Module"],
    }),
    getQuestionTests: builder.query<
      GetQuestionTestsResponse,
      GetQuestionTestsRequest
    >({
      query: ({ courseId, moduleId }) => ({
        url: `${courseId}/modules/${moduleId}/question-tests`,
        method: "GET",
      }),
      providesTags: ["TestResult"],
    }),
    getQuestionFrees: builder.query<
      GetQuestionFreesResponse,
      GetQuestionFreesRequest
    >({
      query: ({ courseId, moduleId }) => ({
        url: `${courseId}/modules/${moduleId}/question-frees`,
        method: "GET",
      }),
      providesTags: ["QuestionFree"],
    }),
    createOrUpdateWorkBook: builder.mutation<
      void,
      CreateOrUpdateWorkBookRequest
    >({
      query: (body) => ({
        url: `${body.courseId}/modules/${body.moduleId}/workbooks`,
        method: "PUT",
        body: body,
      }),
      invalidatesTags: ["WorkBook"],
    }),
    getWorkBook: builder.query<WorkBook, GetWorkBookRequest>({
      query: ({ courseId, moduleId }) => ({
        url: `${courseId}/modules/${moduleId}/workbooks`,
        method: "GET",
      }),
      providesTags: ["WorkBook"],
    }),
    getAllCourses: builder.query<Course[], void>({
      query: () => ({
        url: `/all`,
        method: "GET",
      }),
      providesTags: [{ type: "Courses" }],
    }),
    addUserCourse: builder.mutation<void, AddUserCourseRequest>({
      query: (body) => ({
        url: `/`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Courses"],
    }),
    answerStartCourseQuestionary: builder.mutation<
      void,
      AnswerStartCourseQuestionaryRequest
    >({
      query: (body) => ({
        url: `/answer-start`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Courses"],
    }),
    answerCompletedCourseQuestionary: builder.mutation<
      void,
      AnswerCompletedCourseQuestionaryRequest
    >({
      query: (body) => ({
        url: `/answer-completed`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Courses"],
    }),
    getCoursesPaginated: builder.query<
      PaginatedResponse<CatalogueCourse>,
      GetCoursesPaginatedRequest
    >({
      query: (data) => ({
        url: `/${data.page}`,
        method: "GET",
        params: data,
      }),
      providesTags: [{ type: "Courses", id: "LIST" }],
    }),
    getCategories: builder.query<Category[], void>({
      query: () => ({
        url: `/categories`,
        method: "GET",
      }),
      providesTags: [{ type: "Categories", id: "LIST" }],
    }),
    getCourseCatalogueById: builder.query<
      GetCourseCatalogueByIdResponse,
      string
    >({
      query: (courseId) => ({
        url: `/catalogue/${courseId}`,
        method: "GET",
      }),
      providesTags: [{ type: "Courses" }],
    }),
    submitCourseReview: builder.mutation<void, SubmitCourseReviewRequest>({
      query: (body) => ({
        url: `/${body.courseId}/reviews`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Courses"],
    }),
    getTestimonials: builder.query<TestimonialItem[], void>({
      query: () => ({
        url: "/testimonials",
        method: "GET",
      }),
      providesTags: ["Courses"],
    }),
    getCertificates: builder.query<CertificateItem[], GetCertificatesRequest>({
      query: (params) => ({
        url: "/certificates",
        method: "GET",
        params: { courseId: params.courseId },
      }),
      providesTags: ["Certificates"],
    }),
  }),
});

export const {
  useGetUserCoursesQuery,
  useGetCourseModulesQuery,
  useAddModuleCommentMutation,
  useGetModuleByIdQuery,
  useAnswerQuestionFreesMutation,
  useCreateOrUpdateModulePlanStepsMutation,
  useCreateOrUpdatePlanStepsMutation,
  useDeleteModulePlanStepMutation,
  useDeletePlanStepMutation,
  useCompletePlanMutation,
  useGetUserPlansByModuleIdQuery,
  useGetUserPlansQuery,
  useAnswerQuestionTestMutation,
  useGetQuestionTestsQuery,
  useGetQuestionFreesQuery,
  useCreateOrUpdateWorkBookMutation,
  useGetWorkBookQuery,
  useGetAllCoursesQuery,
  useAddUserCourseMutation,
  useAnswerStartCourseQuestionaryMutation,
  useAnswerCompletedCourseQuestionaryMutation,
  useGetCoursesPaginatedQuery,
  useGetCategoriesQuery,
  useGetCourseCatalogueByIdQuery,
  useSubmitCourseReviewMutation,
  useGetTestimonialsQuery,
  useGetCertificatesQuery,
} = userCoursesApi;
