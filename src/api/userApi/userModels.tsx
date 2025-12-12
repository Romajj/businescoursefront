import { ToArray } from "@/helpers/enum.helper";
import { FileModel, Patches } from "../apiModels";
import { LanguageEnum } from "@/app/_components/language/language.models";

//T
export enum RoleEnum {
  Employee,
  Admin,
}
export interface User extends UserDto {
  password: string;
}
export interface UserDto {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  telegram: string;
  rate: number;
  avatar: string;
  binance: string;
  cardNumber: string;
  iban: string;
  role: RoleEnum;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export enum AccountType {
  Physical,
  Legal,
}

export enum ActivityArea {
  Education,
  Healthcare,
  Finance,
  Sales,
  IT,
  Manufacturing,
  Transportation,
  Energy,
  Construction,
  ArtAndCulture,
  RestaurantBusiness,
  Tourism,
  Law,
  MarketingAndAdvertising,
  ScienceAndResearch,
}

export const activityAreaItems = ToArray(ActivityArea);

export enum LearnFrom {
  Friends,
  SocialNetworks,
  Google,
  Other,
}

export interface AddUserBody {
  email: string;
  password: string;
  accountType: AccountType;
  companyName?: string;
  fullName: string;
  age: number;
  country: string;
  activityArea: ActivityArea;
  phone: string;
  language: LanguageEnum;
}

export interface PatchUserRequest {
  id: string;
  patches: Patches<User>[];
}

export interface GetUserByIdResponse {
  email: string;
  fullName: string;
  description: string;
  phone: string;
  country: string;
  activityArea: ActivityArea;
  avatar: string;
}

export interface Questionary {
  learnFrom: LearnFrom | string;
  strongSides: string;
  toImprove: string;
}

export interface Feedback {
  name: string;
  email: string;
  message: string;
}
export interface Profile {
  avatar: FileModel | null;
  fullName: string;
  description: string;
  phone: string;
  country: string;
  activityArea: ActivityArea;
}


export interface CreateRecoveryCodeRequest {
  language: LanguageEnum;
}

export interface SendEmailVerificationRequest {
  language: LanguageEnum;
}