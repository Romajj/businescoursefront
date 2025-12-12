const StringIsNumber = (value: any) => isNaN(Number(value)) === false;

export const ToArray = (enumme: any) => {
  return Object.keys(enumme)
    .filter(StringIsNumber)
    .map((key) => ({
      key: key,
      value: enumme[key],
    }));
};

export const ToObject = (enumme: any) => {
  return Object.keys(enumme)
    .filter(StringIsNumber)
    .reduce(
      (prev, current) => ({
        ...prev,
        [current]: enumme[current],
      }),
      {}
    );
};

export const EnumToText = (
  enumme: any,
  value: number | undefined,
  text: string
) => {
  if (value) {
    return enumme[value];
  }
  return text;
};

export const StringToEnum = <TEnum>(value: string, TEnum: TEnum) => {
  return TEnum[value as keyof typeof TEnum];
};
