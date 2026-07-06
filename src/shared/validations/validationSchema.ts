import * as Yup from "yup";

export const Step1Schema = Yup.object().shape({
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^\d{10}$/, "Phone number must be 10 digits"),
});

export const Step2Schema = Yup.object().shape({
  otp: Yup.string()
    .required("OTP is required")
    .matches(/^\d{4}$/, "OTP must be 4 digits"),
});

const allowedEmailDomains = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "aol.com",
  "protonmail.com",
  "zoho.com",
  "yopmail.com",
];

export const Step3Schema = Yup.object().shape({
  firstName: Yup.string()
    .required("First name is required")
    .matches(
      /^[A-Za-z\s]+$/,
      "First name cannot contain numbers or special characters"
    ),

  lastName: Yup.string()
    .required("Last name is required")
    .matches(
      /^[A-Za-z\s]+$/,
      "Last name cannot contain numbers or special characters"
    ),

  email: Yup.string()
    .nullable()
    .notRequired()
    .test("is-valid-email", "Invalid email format", function (value) {
      if (!value) return true;
      return Yup.string().email().isValidSync(value);
    })
    .test(
      "is-trusted-domain",
      "Only common email providers (gmail, outlook, etc.) are allowed",
      function (value) {
        if (!value) return true; // skip if empty
        const parts = value.split("@");
        if (parts.length !== 2) return false;
        const domain = parts[1].toLowerCase();
        return allowedEmailDomains.includes(domain);
      }
    ),

  roleId: Yup.string().required("Role is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters long"),

  confirmPassword: Yup.string()
    .required("Confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export const changePasswordSchema = Yup.object().shape({
  oldPassword: Yup.string().required("Old password is required."),
  newPassword: Yup.string()
    .required("New password is required.")
    .min(6, "New password must be at least 6 characters."),
  confirmPassword: Yup.string()
    .required("Confirm password is required.")
    .oneOf([Yup.ref("newPassword")], "Passwords must match."),
});

export const resetPasswordSchema = Yup.object().shape({
  newPassword: Yup.string()
    .required("New Password is required")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
});

export const forgotPasswordSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

export const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email or phone number is required")
    .test("is-email-or-phone", "Invalid email or phone number", (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[6-9]\d{9}$/;
      return emailRegex.test(value || "") || phoneRegex.test(value || "");
    }),
  password: Yup.string()
    .required("Password is required")
    .min(6, "New password must be at least 6 characters."),
});

export const userDetailSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("Full name is required")
    .matches(
      /^[A-Za-z\s]+$/,
      "First name cannot contain numbers or special characters"
    ),
  email: Yup.string().email("Invalid email").optional(),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address must be at least 5 characters"),
});

export const otpSchema = Yup.object().shape({
  otp: Yup.string()
    .matches(/^[0-9]{6}$/, "OTP must be exactly 6 digits")
    .required("OTP is required"),
});

export const addressSchema = Yup.object({
  street: Yup.string().required("Street is required"),
  state: Yup.string().required("State is required"),
  district: Yup.string().required("District is required"),
  city: Yup.string().required("City is required"),
  pincode: Yup.string()
    .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
    .required("Pincode is required"),
});

export const profileSchema = Yup.object().shape({
  firstName: Yup.string().required("First Name required"),
  lastName: Yup.string().required("Last Name required"),
  dob: Yup.string().required("Date of Birth required"),
  gender: Yup.string().required("Gender required"),
  roleId: Yup.string().required("Role required"),
});
