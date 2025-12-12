import BaseButton from "@/app/_components/buttons/base-button";
import { useFileInputContext } from "@/context/file-input.context";
import { LocalizationKeys } from "@/i18n/i18n.models";

const ProfileAddAvatar = () => {
  const { fileInputRef } = useFileInputContext();
  return (
    <BaseButton
      className="empty-btn add"
      title={"+" as LocalizationKeys}
      onClick={() => fileInputRef?.current?.click()}
    />
  );
};

export default ProfileAddAvatar;
