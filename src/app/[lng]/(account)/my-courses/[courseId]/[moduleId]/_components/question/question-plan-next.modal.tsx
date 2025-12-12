import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import Modals from "@/modals/modals";
import { closeModal, showModal, showModalSelfClosing } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import QuestionPlanModal from "./question-plan.modal";
import ButtonBlock, {
  BlockButton,
} from "@/app/_components/buttons/button-block";

const QuestionPlanNextModal = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslationWrapper();

  const handleNext = () => {
    dispatch(showModalSelfClosing(<QuestionPlanModal />));
  };

  const buttons: BlockButton[] = [
    {
      title: t("general.back"),
      onClick: () => dispatch(closeModal()),
      className: "empty-btn",
    },
    {
      title: t("account.courses.modules.modals.plan_steps"),
      onClick: handleNext,
      className: "filled-btn",
    },
  ];

  return (
    <Modals popupClassName="thank-you self">
      <div className="account-title">
        {t("account.courses.modules.modals.plan_title")}
      </div>
      <ButtonBlock buttons={buttons} />
    </Modals>
  );
};

export default QuestionPlanNextModal;
