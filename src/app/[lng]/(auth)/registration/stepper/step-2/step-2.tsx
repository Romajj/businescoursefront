import React from "react";
import FormRegisterSelector from "@/app/[lng]/(auth)/_components/form-register-selector";
import { ToArray } from "@/helpers/enum.helper";
import { AccountType } from "@/api/userApi/userModels";

const Step2 = () => {
  const items = ToArray(AccountType);

  return (
    <>
      <FormRegisterSelector
        label={"auth.account_type"}
        name="accountType"
        placeholder={"auth.account_type_placeholder"}
        items={items}
      />
    </>
  );
};

export default Step2;
