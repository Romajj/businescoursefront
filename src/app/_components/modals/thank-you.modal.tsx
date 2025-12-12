import EmptyButton from "../buttons/empty-button";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { useAppDispatch } from "@/store/store";
import { closeModal } from "@/modals/store/modal.store";
import React from "react";
import { useClickAway } from "react-use";

const ThankYouModal = () => {
  const { t } = useTranslationWrapper();
  const dispatch = useAppDispatch();
  const ref = React.useRef(null);
  useClickAway(ref, () => dispatch(closeModal()));

  return (
    <div className="contact-form-popup thank-you">
      <div className="overlay"></div>
      <div className="contact-form-popup__container" ref={ref}>
        <div className="contact-form-popup__content">
          <div className="icon">
            <img src="/img/icons/account/success-main-gradient.png" />
          </div>
          <div className="account-title">
            {t("thank_modal.thank-you")}
            <br />
            {t("thank_modal.thank-you-title")}
          </div>
          <p>{t("thank_modal.thank-you-text")}</p>
          <EmptyButton
            title="general.close"
            onClick={() => dispatch(closeModal())}
          />
        </div>
      </div>
    </div>
  );
};

export default ThankYouModal;
