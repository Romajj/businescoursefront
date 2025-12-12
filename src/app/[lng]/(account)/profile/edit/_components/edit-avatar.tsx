import React from "react";
import BaseButton from "@/app/_components/buttons/base-button";
import BaseUploadFileForm from "@/app/_components/form/upload-file/base-upload-file-form";
import { getFileSrc } from "@/helpers/file.helper";
import { useFormContext } from "react-hook-form";
import { handleImageOnChange } from "@/helpers/imageFile.helper";
import ProfileAddAvatar from "./profile-avatar";

const EditAvatar = () => {
  const { setValue } = useFormContext();
  return (
    <BaseUploadFileForm
      name={"avatar"}
      handleOnChange={handleImageOnChange}
      renderChildren={(value) => {
        return (
          <div className="profile__avatar">
            <div className="avatar-wrap">
              <div className="img-container">
                <img
                  src={value ? getFileSrc(value) : "/img/portrait.jpg"}
                  className="w-1/3 mb-2 rounded-2xl"
                />
              </div>
              <div className="edit-btns">
                <ProfileAddAvatar />
                {value && (
                  <BaseButton
                    className="white-btn delete"
                    title={"account.delete_photo"}
                    onClick={() => setValue("avatar", null!)}
                  />
                )}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
};

export default EditAvatar;
