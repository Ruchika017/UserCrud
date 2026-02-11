import * as yup from "yup";
import { userFormConfig } from "../config/userFormConfig";

export const userValidationSchema = yup.object(
  userFormConfig.reduce((schema, field) => {
    let validator = yup.string();

    if (field.required) {
      validator = validator.required(`${field.label} is required`);
    }

    if (field.type === "email") {
      validator = validator.email("Invalid email format");
    }

    if (field.name === "phone") {
      validator = validator.matches(
        /^[0-9]{10}$/,
        "Phone number must be 10 digits"
      );
    }

    schema[field.name] = validator;
    return schema;
  }, {})
);
