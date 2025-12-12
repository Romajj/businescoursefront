"use client";
import React from "react";
import FormRegisterSelector from "@/app/[lng]/(auth)/_components/form-register-selector";
import FormInput from "@/app/_components/form/form-input";
import { activityAreaItems } from "@/api/userApi/userModels";
import CountryAutocomplete from "@/app/[lng]/_components/forms/country-autocomplete";

const Step4 = () => {

  return (
    <>
      <CountryAutocomplete />
      <FormRegisterSelector
        label={"auth.activity_area"}
        name="activityArea"
        placeholder={"auth.no_choose"}
        items={activityAreaItems}
      />
      <FormInput
        label={"auth.phone"}
        name="phone"
        id="reg-phone"
        placeholder="+38 (097) 111 11 11"
        type="number"
      />
    </>
  );
};

export default Step4;
