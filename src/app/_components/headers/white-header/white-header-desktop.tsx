"use client";
import { useAppDispatch } from "@/store/store";
import FilledButton from "../../buttons/filled-button";
import LanguageSelector from "../../language/language-selector";
import Logo from "../logo";
import MainMenu from "../main-menu";
import NotificationButton from "./notification-button";
import { getFileSrc } from "@/helpers/file.helper";
import { showModal } from "@/modals/store/modal.store";
import FeedbackModal from "../../modals/feedback.modal";
import { useGetCurrentUser } from "@/hooks/useGetCurrentUser";
import { useRouter } from "next/navigation";
import ImageBackend from "../../common/image-backend";

const WhiteHeaderDesktop = () => {
  const user = useGetCurrentUser();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleFeedbackClick = () => {
    dispatch(
      showModal(<FeedbackModal/>)
    );
  };
  return (
    <div className="header scroll header-desktop">
      <div className="container account">
        <Logo onClick={() => router.push("/")}/>
        <MainMenu />
        <div className="header-btns">
          <NotificationButton />
          <FilledButton
            title={"account.feedback"}
            onClick={handleFeedbackClick}
          />
          <LanguageSelector arrowColor="#111111" />
          <div className="account-avatar img-container">
            <ImageBackend fileName={user?.avatar} fallbackSrc="/img/portrait.jpg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhiteHeaderDesktop;
