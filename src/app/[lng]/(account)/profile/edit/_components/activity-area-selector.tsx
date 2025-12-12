"use client";
import React from "react";
import FormSelector from "@/app/_components/form/form-selector";
import { activityAreaItems } from "@/api/userApi/userModels";

const ActivityAreaSelector = () => {

  return (
    <FormSelector
      label={"account.edit.activity_area"}
      name="activityArea"
      placeholder={"account.edit.activity_area_placeholder"}
      id="profile-activity"
      items={activityAreaItems}
    />
  );
};

export default ActivityAreaSelector;
