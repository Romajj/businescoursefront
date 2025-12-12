"use client";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import FormTextarea from "@/app/_components/form/form-textarea";
import * as yup from "yup";
import EditAvatar from "./_components/edit-avatar";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { Profile } from "@/api/userApi/userModels";
import { useUpdateProfileMutation } from "@/api/userApi/userApi";
import { useApiResponse } from "@/helpers/helper";
import { useRouter } from "next/navigation";
import { mapFile } from "@/helpers/file.helper";
import { useGetCurrentUser } from "@/hooks/useGetCurrentUser";
import AllBannersWrapper from "../../_components/all-banners-wrapper";
import ActivityAreaSelector from "./_components/activity-area-selector";
import CountryAutocomplete from "../../../_components/forms/country-autocomplete";

const profileEditSchema = yup.object().shape({
  fullName: yup.string().required(),
  description: yup.string().required(),
  phone: yup.string().required(),
  country: yup.string().required(),
  activityArea: yup.string().required(),
  avatar: yup.mixed().nullable(),
});

type ProfileEditSchemaType = yup.InferType<typeof profileEditSchema>;

const EditProfilePage = () => {
  const { t } = useTranslationWrapper();
  const [updateProfile] = useUpdateProfileMutation();
  const handleSuccessAndError = useApiResponse();
  const router = useRouter();

  const user = useGetCurrentUser();

  const defaultValues: ProfileEditSchemaType = {
    fullName: "",
    description: "",
    phone: "",
    country: "",
    activityArea: "",
    avatar: null!,
  };

  const values: ProfileEditSchemaType = {
    fullName: user?.fullName ?? "",
    description: user?.description ?? "",
    phone: user?.phone ?? "",
    country: user?.country ?? "",
    activityArea: user?.activityArea.toString() ?? "",
    avatar: user?.avatar ?? null!,
  };

  const onSubmit = async (data: ProfileEditSchemaType) => {
    const body: Profile = {
      fullName: data.fullName,
      description: data.description,
      phone: data.phone,
      country: data.country,
      activityArea: +data.activityArea,
      avatar: await mapFile(data.avatar as File),
    };

    handleSuccessAndError(async () => {
      await updateProfile(body).unwrap();
      router.push("/profile");
    }, "");
  };

  return (
    <AllBannersWrapper>
      <h2>{t("account.edit_profile")}</h2>
      <div className="profile edit">
        <CustomForm
          onSubmit={onSubmit}
          schema={profileEditSchema}
          defaultValues={defaultValues}
          startValues={values}
          className="profile-edit-form"
        >
            <EditAvatar />
          <div className="profile__info">
            <FormInput
              label={"account.edit.name"}
              name="fullName"
              placeholder={"account.edit.name_placeholder"}
              id="profile-name"
            />
            <FormTextarea
              label={"account.edit.description"}
              name="description"
              id="profile-description"
              placeholder=""
            />
            <FormInput
              label={"account.edit.phone"}
              name="phone"
              placeholder="+38 (___) ___ __ __"
              id="profile-tel"
            />
            <CountryAutocomplete />
            <ActivityAreaSelector />
            <SubmitButton title={"general.save"} />
          </div>
        </CustomForm>
      </div>
    </AllBannersWrapper>
  );
};

export default EditProfilePage;
