"use client";
import { LearnFrom } from "@/api/userApi/userModels";
import EmptyButton from "@/app/_components/buttons/empty-button";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { CustomForm } from "@/app/_components/form/customForm";
import FormSelector from "@/app/_components/form/form-selector";
import FormTextarea from "@/app/_components/form/form-textarea";
import { ToArray } from "@/helpers/enum.helper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import LearnFromOther from "./_components/learn-from-other";
import { useCreateQuestionaryMutation } from "@/api/userApi/userApi";
import { useApiResponse } from "@/helpers/helper";
import AllBannersWrapper from "../_components/all-banners-wrapper";

const items = ToArray(LearnFrom);

const questionarySchema = yup.object().shape({
  learnFrom: yup.string().required(),
  learnFromOther: yup.string().when("learnFrom", {
    is: (val: string) => val === items[LearnFrom.Other].key,
    then: (schema: yup.StringSchema) => schema.required(),
    otherwise: (schema: yup.StringSchema) => schema.notRequired().nullable(),
  }),
  strongSides: yup.string().required(),
  toImprove: yup.string().required(),
});

type QuestionarySchemaType = yup.InferType<typeof questionarySchema>;

const defaultValues: QuestionarySchemaType = {
  learnFrom: "",
  learnFromOther: "",
  strongSides: "",
  toImprove: "",
};

const QuestionaryPage = () => {
  const { t } = useTranslationWrapper();
  const router = useRouter();
  const [createQuestionary] = useCreateQuestionaryMutation();
  const handleSuccessAndError = useApiResponse();

  const onSubmit = (data: QuestionarySchemaType) => {
    handleSuccessAndError(async () => {
      await createQuestionary({
        learnFrom:
          data.learnFrom === LearnFrom.Other.toString()
            ? data.learnFromOther ?? ""
            : data.learnFrom,
        strongSides: data.strongSides,
        toImprove: data.toImprove,
      }).unwrap();
      router.push("/profile");
    }, "");
  };

  return (
    <AllBannersWrapper>
      <div className="questionary">
        <div className="questionary__title">
          {t("account.questionary.title")}
        </div>
        <p>{t("account.questionary.description")}</p>
        <CustomForm
          onSubmit={onSubmit}
          schema={questionarySchema}
          defaultValues={defaultValues}
          className="questionary__form"
        >
          <FormSelector
            label={"account.questionary.learn_from"}
            name="learnFrom"
            id="question-1"
            items={items}
          />
          <LearnFromOther />
          <FormTextarea
            label={"account.questionary.strong_sides"}
            name="strongSides"
            id="question-2"
            placeholder=""
          />
          <FormTextarea
            label={"account.questionary.improve"}
            name="toImprove"
            id="question-3"
            placeholder=""
          />
          <div className="btns">
            <SubmitButton title={"general.send"} />
            <EmptyButton
              title={"general.skip"}
              onClick={() => router.push("/profile")}
            />
          </div>
        </CustomForm>
      </div>
    </AllBannersWrapper>
  );
};

export default QuestionaryPage;
