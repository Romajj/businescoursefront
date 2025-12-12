import React from "react";
import FormInput from "@/app/_components/form/form-input";
import TabsWrapper from "@/app/[lng]/(auth)/_components/tabs-wrapper";

const Step1 = () => {
  return (
    <TabsWrapper
      itemStyle={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      <FormInput
        label={"auth.email"}
        name="email"
        id="reg-email"
        placeholder="example@gmail.com"
      />
      <FormInput
        label={"auth.password"}
        name="password"
        id="reg-password"
        placeholder="********"
      />
      <FormInput
        label={"auth.confirm_password"}
        name="confirmPassword"
        id="confirm-reg-password"
        placeholder="********"
      />
    </TabsWrapper>
  );
};

export default Step1;
