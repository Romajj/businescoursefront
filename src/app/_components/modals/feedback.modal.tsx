import EmptyButton from "../buttons/empty-button";
import SubmitButton from "../buttons/submit-button";
import { CustomForm } from "../form/customForm";
import * as yup from "yup";
import FormInput from "../form/form-input";
import FormTextarea from "../form/form-textarea";
import { useAppDispatch } from "@/store/store";
import { closeModal, showModalSelfClosing } from "@/modals/store/modal.store";
import ThankYouModal from "./thank-you.modal";
import React from "react";
import { useClickAway } from "react-use";
import { useAddFeedbackMutation } from "@/api/userApi/userApi";
import { useApiResponse } from "@/helpers/helper";

const feedbackSchema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email().required(),
  message: yup.string().required(),
});

type FeedbackSchemaType = yup.InferType<typeof feedbackSchema>;

const defaultValues: FeedbackSchemaType = {
  name: "",
  email: "",
  message: "",
};

const FeedbackModal = () => {
  const dispatch = useAppDispatch();
  const [addFeedback] = useAddFeedbackMutation();
  const handleSuccessAndError = useApiResponse();
  const ref = React.useRef(null);
  useClickAway(ref, () => dispatch(closeModal()));

  const onSubmit = async (data: FeedbackSchemaType) => {
    await handleSuccessAndError(
      () => addFeedback(data).unwrap(),
      ""
    );
    dispatch(showModalSelfClosing(<ThankYouModal />));
  };
  return (
    <div className="contact-form-popup">
      <div className="overlay" />
      <div className="contact-form-popup__container" ref={ref}>
        <div className="contact-form-popup__content">
          <h3>Lorem ipsum dolor sit amet, consectetur.</h3>
          <CustomForm
            onSubmit={onSubmit}
            schema={feedbackSchema}
            defaultValues={defaultValues}
            className="contact-form"
          >
            <FormInput
              label={"feedback_modal.name"}
              name="name"
              placeholder={"feedback_modal.name"}
              id="contact-name"
              isRequired
            />

            <FormInput
              label={"feedback_modal.email"}
              name="email"
              placeholder={"feedback_modal.email"}
              id="contact-email"
              isRequired
            />

            <FormTextarea
              label={"feedback_modal.message"}
              name="message"
              id="contact-message"
              placeholder={"feedback_modal.message"}
              blockClassName="message"
            />
            <hr />
            <div className="btns">
              <SubmitButton title={"general.send"} />
              <EmptyButton
                title={"general.back"}
                onClick={() => dispatch(closeModal())}
              />
            </div>
          </CustomForm>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
