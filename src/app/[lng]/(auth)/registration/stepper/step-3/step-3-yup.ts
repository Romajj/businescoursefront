import * as yup from "yup";

export const thirdStepSchema = yup.object().shape({
  fullName: yup.string().required(),
  age: yup.string().required(),
  companyName: yup.string().when("type", (values, schema, options) => {
    return options.parent.type == "1"
      ? schema.required()
      : schema.notRequired();
  }),
});

type ThirdStepSchemaType = yup.InferType<typeof thirdStepSchema>;

export const thirdStepDefaultValues: ThirdStepSchemaType = {
  fullName: "",
  age: "",
  companyName: "",
};
