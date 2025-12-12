"use client";
import React from "react";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import FormInput from "@/app/_components/form/form-input";
import * as yup from "yup";
import { CustomForm } from "@/app/_components/form/customForm";
import FormTextarea from "@/app/_components/form/form-textarea";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import SubmitButton from "@/app/_components/buttons/submit-button";

export const contactSchema = yup.object().shape({
  name: yup.string().required("Заповніть, будь ласка, це поле"),
  email: yup.string().email("Невірний формат електронної пошти").required("Заповніть, будь ласка, це поле"),
  message: yup.string(),
});

export type ContactSchemaType = yup.InferType<typeof contactSchema>;

export const contactSchemaDefaultValues: ContactSchemaType = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const { t } = useTranslationWrapper();
  const onSubmit = (data: ContactSchemaType) => {
    console.log(data);
  };

  return (
    <MainContainer sectionClassName="contact">
      <div className="content">
        <Subtitle text={"feedbackForm"} />
        <h2>{t("contact.title")}</h2>
        <p className="text-gray">
        {t("contact.description")}
        </p>

        <CustomForm
          onSubmit={onSubmit}
          schema={contactSchema}
          defaultValues={contactSchemaDefaultValues}
          className="contact-form"
        >
          <FormInput
            name="name"
            placeholder={"general.name"}
            id="contact-name"
          />
          <FormInput
            name="email"
            placeholder={"general.email"}
            id="contact-email"
          />
          <FormTextarea
            name="message"
            placeholder={"general.message"}
            id="contact-message"
            blockClassName="message"
          />

          <SubmitButton title={"send"} />
        </CustomForm>
      </div>
    </MainContainer>
  );
};

export default Contact;
