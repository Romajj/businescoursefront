"use client";
import React, { ComponentType } from "react";
import { CustomForm } from "@/app/_components/form/customForm";
import * as yup from "yup";
import {
  useCreateUserMutation,
} from "@/api/userApi/userApi";
import { useApiResponse } from "@/helpers/helper";
import { AddUserBody } from "@/api/userApi/userModels";
import Step1 from "@/app/[lng]/(auth)/registration/stepper/step-1/step-1";
import {
  firstStepDefaultValues,
  firstStepSchema,
} from "@/app/[lng]/(auth)/registration/stepper/step-1/step-1-yup";
import Step2 from "@/app/[lng]/(auth)/registration/stepper/step-2/step-2";
import {
  secondStepDefaultValues,
  secondStepSchema,
} from "@/app/[lng]/(auth)/registration/stepper/step-2/step-2-yup";
import { useRouter } from "next/navigation";
import Step3 from "@/app/[lng]/(auth)/registration/stepper/step-3/step-3";
import {
  thirdStepDefaultValues,
  thirdStepSchema,
} from "@/app/[lng]/(auth)/registration/stepper/step-3/step-3-yup";
import Step4 from "@/app/[lng]/(auth)/registration/stepper/step-4/step-4";
import {
  fourthStepDefaultValues,
  fourthStepSchema,
} from "@/app/[lng]/(auth)/registration/stepper/step-4/step-4-yup";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { setToken } from "@/store/auth.slice";
import { useAppDispatch } from "@/store/store";
import EmptyButton from "@/app/_components/buttons/empty-button";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { LanguageEnum } from "@/app/_components/language/language.models";

interface StepModel<T extends yup.ISchema<any>> {
  Component: ComponentType;
  schema: T;
  defaultValues: any;
}

const stepper: StepModel<any>[] = [
  {
    Component: Step1,
    schema: firstStepSchema,
    defaultValues: firstStepDefaultValues,
  },
  {
    Component: Step2,
    schema: secondStepSchema,
    defaultValues: secondStepDefaultValues,
  },
  {
    Component: Step3,
    schema: thirdStepSchema,
    defaultValues: thirdStepDefaultValues,
  },
  {
    Component: Step4,
    schema: fourthStepSchema,
    defaultValues: fourthStepDefaultValues,
  },
];

const Page = () => {
  const [createUser] = useCreateUserMutation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const currentStep = stepper[currentStepIndex];
  const { t, i18n } = useTranslationWrapper();

  const handleSuccessAndError = useApiResponse();

  const onSubmit = (data: any) => {
    if (currentStepIndex !== stepper.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      return;
    }

    const body: AddUserBody = {
      email: data.email,
      password: data.password,
      accountType: +data.accountType,
      companyName: data.companyName,
      fullName: data.fullName,
      age: +data.age,
      country: data.country,
      activityArea: +data.activityArea,
      phone: data.phone,
      language: LanguageEnum[i18n.language as keyof typeof LanguageEnum]
    };

    handleSuccessAndError(async () => {
      const token = await createUser(body).unwrap();
      dispatch(setToken({ token }));
      router.push("/confirm-email");
    }, t("auth.success_registration"));
  };

  const handleBackButton = () => {
    setCurrentStepIndex(currentStepIndex - 1);
  };

  const handleContinueWithoutRegistration = () => {
    router.push("/");
  };

  return (
    <CustomForm
      schema={currentStep.schema}
      defaultValues={currentStep.defaultValues}
      onSubmit={onSubmit}
    >
      <currentStep.Component />

      <SubmitButton
        title={
          currentStepIndex == stepper.length - 1
            ? "auth.create_account"
            : "auth.continue"
        }
      />
      <EmptyButton
        title={currentStepIndex ? "general.back" : "auth.continue_without_account"}
        onClick={
          currentStepIndex
            ? handleBackButton
            : handleContinueWithoutRegistration
        }
      />
    </CustomForm>
  );
};

export default Page;
