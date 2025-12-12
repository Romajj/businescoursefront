import React from "react";
import FormInput from "@/app/_components/form/form-input";
import { useFormContext } from "react-hook-form";
import { AccountType } from "@/api/userApi/userModels";

const Step3 = () => {
  const { getValues } = useFormContext();
  const accountType = getValues("accountType");

  return (
    <>
      {accountType == AccountType.Legal && (
        <FormInput
          label={"auth.company_name"}
          name="companyName"
          id="reg-company-name"
          placeholder="LiteralNestWeb"
        />
      )}
      <FormInput
        label={"auth.full_name"}
        name="fullName"
        id="reg-name"
        placeholder="David Smith"
      />
      <FormInput
        label={"auth.age"}
        name="age"
        id="reg-age"
        placeholder="21"
        type="number"
      />
    </>
  );
};

export default Step3;
