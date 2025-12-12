import { FileModel } from "../apiModels";

export interface UserCourse {
  id: string;
  titleKey: string;
  imageKey: string;
  categoryKey: string;
  modulesCount: number;
  completedModulesCount: number;
}

export interface AddModuleCommentRequest {
  moduleId: string;
  comment: string;
}

export interface UserModuleList {
  modules: UserModuleListItem[];
  isStarted: boolean;
  isCompleted: boolean;
  hasStartAnswers: boolean;
  hasCompletedAnswers: boolean;
}
export interface UserModuleListItem {
  id: string;
  titleKey: string;
  isCompleted: boolean;
  videoSrc: string;
  comment: string;
}

export interface GetModuleByIdRequest {
  courseId: string;
  moduleId: string;
}

export interface UserModule {
  id: string;
  titleKey: string;
  videoSrc: string;
  fileNamesKeys: {
    [language: string]: string[];
  };
}

export interface UserQuestionTest {
  questionTestId: string;
  questionKey: string;
  userAnswers: UserAnswerResult[] | null;
  answers: AnswerResult[];
  result: number;
}

export interface UserQuestionFree {
  questionFreeId: string;
  questionKey: string;
  answer: string | null;
}

export interface Workbook {
  comment: string;
  fileNames: string[];
}

export interface AnswerQuestionFreesRequest {
  answers: AnswerQuestionFreeEntry[];
  courseId: string;
}

export interface AnswerQuestionFreeEntry {
  questionId: string;
  answer: string;
}
export interface AnswerQuestionTestRequest {
  courseId: string;
  moduleId: string;
  answers: AnswerQuestionTestEntry[];
}

export interface AnswerQuestionTestEntry {
  questionId: string;
  questionAnswers: AnswerTest[];
}
export interface AnswerTest {
  answerId: string;
  isRight: boolean;
}

export interface GetUserPlansByModuleIdResponse {
  plans: PlanStep[];
}
export interface GetUserPlansByModuleIdRequest {
  courseId: string;
  moduleId: string;
}
export interface GetUserPlansResponse {
  plans: PlanStep[];
}
export interface GetUserPlansRequest {
}
export interface CreateOrUpdateModulePlanStepsRequest {
  courseId: string;
  moduleId: string;
  planStep: PlanStep;
}
export interface CreateOrUpdatePlanStepsRequest {
  planStep: PlanStep;
}
export interface DeleteModulePlanStepRequest {
  courseId: string;
  moduleId: string;
  planStepId: string;
}
export interface DeletePlanStepRequest {
  planStepId: string;
}
export interface CompletePlanRequest {
  planId: string;
}
export interface PlanStep {
  id?: string;
  comment: string;
  date: Date;
  status?: PlanStatus;
}

export enum PlanStatus {
  NotStarted,
  InProgress,
  Completed
}

export interface GetQuestionTestsResponse {
  questionTests: QuestionTest[];
  result: number;
}

export interface GetQuestionTestsRequest {
  courseId: string;
  moduleId: string;
}
export interface QuestionTest {
  questionTestId: string;
  questionKey: string;
  answers: AnswerResult[];
  result: number;
}
export interface GetQuestionFreesResponse {
  questionFrees: QuestionFree[];
}

export interface GetQuestionFreesRequest {
  courseId: string;
  moduleId: string;
}
export interface QuestionFree {
  questionFreeId: string;
  questionKey: string;
  answer: string;
}
export interface AnswerResult {
  answerId: string;
  isRight: boolean;
  textKey: string;
  isUserAnswer: boolean;
}

export interface UserAnswerResult {
  answerId: string;
  isRight: boolean;
}

export interface CreateOrUpdateWorkBookRequest {
  courseId: string;
  moduleId: string;
  comment?: string;
  file?: FileModel;
}

export interface WorkBook {
  comment: string;
  fileNames: FileModel[];
}

export interface GetWorkBookRequest {
  courseId: string;
  moduleId: string;
}

export interface Course {
  id: string;
  price: number;
  totalMinutes: number;
  previewImageNameKey: string;
  titleKey: string;
  shortDescriptionKey: string;
  categoryKey: string;
  studentsCount: number;
  averageRating: number;
  totalRatings: number;
}

export interface AddUserCourseRequest {
  courseId: string;
}

export interface AnswerStartCourseQuestionaryRequest {
  courseId: string;
  answers: string[];
}
export interface AnswerCompletedCourseQuestionaryRequest {
  courseId: string;
  answers: string[];
}

export interface GetCoursesPaginatedRequest {
  page: number;
  count: number;
  categoryIds?: string[];
}

export interface CatalogueCourse {
  id: string;
  titleKey: string;
  categoryKey: string;
  averageRating: number;
  totalRatings: number;
}

export interface Category {
  id: string;
  nameKey: string;
}

export interface GetCourseCatalogueByIdResponse {
  id: string;
  price: number;
  titleKey: string;
  shortDescriptionKey: string;
  previewVideoNameKey: string;
  previewImageNameKey: string;
  previewImagesNameKeys: {
    [language: string]: string[];
  };
  category: GetCourseCatalogueByIdCategoryResponse;
  modules: GetCourseCatalogueByIdModuleResponse[];
  totalMinutes: number;
  studentsCount: number;
  advantages: CourseAdvantageModel[];
  formats: CourseFormatModel[];
  averageRating: number;
  totalRatings: number;
}

export interface CourseAdvantageModel {
  id: string;
  titleKey: string;
  textKey: string;
}

export interface CourseFormatModel {
  id: string;
  titleKey: string;
  descriptionKey: string;
  imageKey: string;
}

export interface GetCourseCatalogueByIdCategoryResponse {
  id: string;
  name: string;
}

export interface GetCourseCatalogueByIdModuleResponse {
  id: string;
  title: string;
  shortDescription: string;
  longDescriptionKey: string;
  shortDescriptionListItems: string[];
}

export interface SubmitCourseReviewRequest {
  courseId: string;
  rating: number;
  review: string;
  language: string;
}

export interface TestimonialItem {
  text: string;
  authorName: string;
  rating: number;
  portrait?: string;
}

export interface GetCertificatesRequest {
  courseId?: string;
}
export interface CertificateItem {
  title: string;
  previewImage: string;
}