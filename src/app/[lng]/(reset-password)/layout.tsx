"use client";
import MainWrapper from "../(auth)/_components/main-wrapper";
import { useRouter } from "next/navigation";
import "../../../../public/css/send-code-page.css";
import EmptyButton from "@/app/_components/buttons/empty-button";

interface ResetPasswordLayoutProps {
  children: React.ReactNode;
}
const ResetPasswordLayout = (props: ResetPasswordLayoutProps) => {
  const { children } = props;
  const router = useRouter();

  return (
    <MainWrapper>
      {children}
      <EmptyButton title={"general.back"} onClick={() => router.back()} />
    </MainWrapper>
  );
};

export default ResetPasswordLayout;
