import { LearnFrom } from "@/api/userApi/userModels";
import FormInput from "@/app/_components/form/form-input";
import { useFormContext } from "react-hook-form";

const LearnFromOther = () => {
  const { watch } = useFormContext();
  const learnFrom = watch("learnFrom");

  if (learnFrom !== LearnFrom.Other.toString()) {
    return null;
  }
  return (
    <FormInput
      name="learnFromOther"
      placeholder="Напишіть свій варіант"
    />
  );
};
export default LearnFromOther;
