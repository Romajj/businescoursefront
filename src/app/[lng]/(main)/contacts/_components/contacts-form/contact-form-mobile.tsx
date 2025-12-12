import { contactSchema, contactSchemaDefaultValues, ContactSchemaType } from "@/app/[lng]/_components/contact";
import SubmitButton from "@/app/_components/buttons/submit-button";
import MainContainer from "@/app/_components/containers/main-container";
import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import FormTextarea from "@/app/_components/form/form-textarea";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import { useTranslation } from "react-i18next";

const ContactFormMobile = () => {
  const { t } = useTranslation();

  const onSubmit = (data: ContactSchemaType) => {
    console.log(data);
  };


  return (
    <MainContainer sectionClassName="contact contacts-page-form-mob">
      <div className="content">
        <div>
          <Subtitle text="contacts.form_title" />
          <h2>{t("contacts.form_heading")}</h2>
          <TextGrayBlock text="contacts.form_description" />
          <CustomForm
            onSubmit={onSubmit}
            schema={contactSchema}
            defaultValues={contactSchemaDefaultValues}
            className="contact-form"
          >
            <FormInput
              name="name"
              label="contacts.form.name"
              placeholder="contacts.form.name_placeholder"
            />
            <FormInput
              name="email"
              label="contacts.form.email"
              placeholder="contacts.form.email_placeholder"
            />
            <FormTextarea
              name="message"
              label="contacts.form.message"
              placeholder="contacts.form.message_placeholder"
            />
            <SubmitButton title="contacts.form.submit" />
          </CustomForm>
        </div>
      </div>
    </MainContainer>
  );
};

export default ContactFormMobile;
