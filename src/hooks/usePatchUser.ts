import { useAppSelector } from "@/store/store";
import { selectDecodedToken } from "@/store/auth.slice";
import { usePatchUserMutation } from "@/api/userApi/userApi";
import { PatchUserRequest } from "@/api/userApi/userModels";

export const usePatchUser = () => {
  const [patchUserMutation] = usePatchUserMutation();
  const decodedToken = useAppSelector(selectDecodedToken);

  const patchUser = (
    patches: PatchUserRequest["patches"],
    id?: string
  ) => {
    if (!id && !decodedToken) return;
    return patchUserMutation({ id: id ?? decodedToken!.id, patches }).unwrap();
  };

  return patchUser;
};
