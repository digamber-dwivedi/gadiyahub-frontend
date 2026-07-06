"use client";

import { Field, ErrorMessage, useFormikContext } from "formik";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function StepDetails({ roles }: { roles: any[] }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { setFieldValue } = useFormikContext();

  const allowedNameRegex = /^[A-Za-z\s]*$/;

  const preventInvalidCharacters = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (!allowedNameRegex.test(e.key)) {
      e.preventDefault();
    }
  };

  const preventInvalidPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text");
    if (!allowedNameRegex.test(pasted)) {
      e.preventDefault();
    }
  };

  const capitalizeFirstLetter = (value: string) => {
    return value.toLowerCase().replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());
  };

  const handleNameChange = (field: string, value: string) => {
    const cleaned = value.replace(/[^A-Za-z\s]/g, "");
    const capitalized = capitalizeFirstLetter(cleaned);
    setFieldValue(field, capitalized);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {["firstName", "lastName"].map((field, index) => (
          <div className="w-full" key={index}>
            <Field name={field}>
              {({ field: formikField }: any) => (
                <input
                  {...formikField}
                  type="text"
                  placeholder={
                    field === "firstName" ? "First Name" : "Last Name"
                  }
                  onKeyDown={preventInvalidCharacters}
                  onPaste={preventInvalidPaste}
                  onChange={(e) => handleNameChange(field, e.target.value)}
                  className="w-full border max-md:border-b border-primary text-sm focus:outline-primary rounded-lg px-4 py-3"
                />
              )}
            </Field>
            <ErrorMessage
              name={field}
              component="div"
              className="text-red-500 text-sm"
            />
          </div>
        ))}
      </div>

      <Field
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="off"
        className="w-full border max-md:border-b border-primary text-sm focus:outline-primary rounded-lg px-4 py-3"
      />
      <ErrorMessage
        name="email"
        component="div"
        className="text-red-500 text-sm"
      />

      <Field
        as="select"
        name="roleId"
        className="w-full border max-md:border-b border-primary text-sm rounded-md px-4 py-3 focus:outline-primary"
      >
        <option value="" disabled>
          Select a role
        </option>
        {roles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.name}
          </option>
        ))}
      </Field>
      <ErrorMessage
        name="roleId"
        component="div"
        className="text-red-500 text-sm"
      />

      {["password", "confirmPassword"].map((field) => {
        const isPassword = field === "password";
        const show = isPassword ? showPassword : showConfirmPassword;
        const toggle = () =>
          isPassword
            ? setShowPassword(!showPassword)
            : setShowConfirmPassword(!showConfirmPassword);

        return (
          <div className="mb-2" key={field}>
            <div className="relative">
              <Field
                name={field}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                placeholder={
                  field === "password" ? "Password" : "Confirm Password"
                }
                className="w-full border max-md:border-b border-primary text-sm focus:outline-primary rounded-lg px-4 py-3 pr-12"
              />
              <span
                onClick={toggle}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {show ? (
                  <AiOutlineEyeInvisible className="text-gray-600 text-2xl" />
                ) : (
                  <AiOutlineEye className="text-gray-600 text-2xl" />
                )}
              </span>
            </div>
            <ErrorMessage
              name={field}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
        );
      })}
    </div>
  );
}
