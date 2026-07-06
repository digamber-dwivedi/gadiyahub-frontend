// profile/utils/profile.validation.ts

import * as Yup from "yup";
export const calculateAge = (dob: string): number => {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
};

export const profileValidationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),

  lastName: Yup.string().required("Last name is required"),

  dob: Yup.string()
    .nullable()
    .test("age-range", "Age must be between 18 and 80 years", (value) => {
      if (!value) return true; // optional
      const age = calculateAge(value);
      return age >= 18 && age <= 80;
    }),

  gender: Yup.string().nullable(),
});
