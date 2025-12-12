import { ContactSchemaType, contactSchema, contactSchemaDefaultValues } from "@/app/[lng]/_components/contact";
import SubmitButton from "@/app/_components/buttons/submit-button";
import MainContainer from "@/app/_components/containers/main-container";
import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import FormTextarea from "@/app/_components/form/form-textarea";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import { useTranslation } from "react-i18next";

const socialItems = [
  {
    className: "instagram",
    href: "#",
  },
  {
    className: "fb",
    href: "#",
  },
];

const ContactFormDesktop = () => {
  const { t } = useTranslation();

  const onSubmit = (data: ContactSchemaType) => {
    console.log(data);
  };

  return (
    <MainContainer sectionClassName="contact contacts-page-form">
      <div className="content">
        <div className="content__wrap">
          <div className="contact__text">
            <Subtitle text="contacts.form_title" />
            <h2>{t("contacts.form_heading")}</h2>
            <TextGrayBlock text="contacts.form_description" />
          </div>

          <div className="social">
            {socialItems.map((item) => (
              <a
                key={item.className}
                href={item.href}
                className={item.className}
                target="_blank"
                rel="noopener noreferrer"
              />
            ))}
          </div>
        </div>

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
    </MainContainer>
  );
};

export default ContactFormDesktop;
