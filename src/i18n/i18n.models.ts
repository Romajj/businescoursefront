import ua from "../../public/locales/uk.json";

type FlattenKeys<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T]: `${FlattenKeys<
        T[K],
        `${Prefix & string}${K & string}${T[K] extends object ? "." : ""}`
      >}`;
    }[keyof T]
  : Prefix;

export type LocalizationKeys = FlattenKeys<typeof ua>;

export type ErrorKeys = FlattenKeys<typeof ua.errors>;
