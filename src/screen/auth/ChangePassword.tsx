"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { changePasswordSchema } from "@/shared/validations/validationSchema";
import { FaLock } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import Link from "next/link";
import { RippleButton } from "@/components/ui/button";
import { texts } from "@/shared/ui-texts/texts";
import { useLazyChangePassword } from "@/redux/services/account";
import showToast from "@/shared/utils/toast";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/shared/constants";
import { useSession } from "next-auth/react";

const PasswordField = ({ name, placeholder, show, toggle }: any) => (
  <div>
    <div className="flex items-center gap-2 w-full border border-primary rounded-lg px-4 bg-white py-3 sm:py-4">
      <FaLock className="text-gray-600" />
      <Field
        type={show ? "text" : "password"}
        name={name}
        placeholder={placeholder}
        className="w-full bg-white border-0 focus:outline-none font-medium"
      />
      <div onClick={toggle} className="cursor-pointer">
        {show ? (
          <AiOutlineEyeInvisible className="text-gray-600 text-2xl" />
        ) : (
          <AiOutlineEye className="text-gray-600 text-2xl" />
        )}
      </div>
    </div>
    <ErrorMessage
      name={name}
      component="p"
      className="text-red-600 text-sm mt-1 ml-2"
    />
  </div>
);

const ChangePassword = () => {
  const { changePassword } = texts;
  const [show, setShow] = useState({ old: false, new: false, confirm: false });
  const [isChanged, setIsChanged] = useState(false);
  const { width, height } = useWindowSize();
  const [triggerChangePassword, { isLoading }] = useLazyChangePassword();
  const router = useRouter();
  const { update } = useSession();

  const toggle = (key: keyof typeof show) =>
    setShow((s) => ({ ...s, [key]: !s[key] }));

  const handleSubmit = async (values: any) => {
    try {
      const sanitizedValues = {
        oldPassword: values.oldPassword.replace(/\s+/g, ""),
        newPassword: values.newPassword.replace(/\s+/g, ""),
        confirmPassword: values.confirmPassword.replace(/\s+/g, ""),
      };
      const response = await triggerChangePassword(sanitizedValues).unwrap();
      const newToken = response?.data?.accessToken;
      if (newToken) {
        await update({ newToken });
      }
      showToast.success("Password changed successfully!");
      setIsChanged(true);
      router.push(APP_ROUTES.ACCOUNT);
    } catch (error: any) {
      showToast.error(
        error?.data?.messages?.[0] ||
          "Failed to change password. Please try again.",
      );
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center md:bg-gray-50 bg-white overflow-hidden px-2">
      {isChanged && <Confetti width={width} height={height} />}

      <div className="relative z-10 w-full max-w-6xl overflow-hidden md:border border-gray-300 bg-white md:shadow rounded-xl flex flex-row gap-10 md:px-6 md:py-5">
        <div className="w-[700px] h-[700px] absolute rounded-full -top-[50px] max-md:hidden -left-[38%] min-[850px]:-left-[30%] lg:-left-[17%] bg-gradient-to-tl from-[#20569C] to-[#69A0E7] shadow-[-4px_-6px_46px_0px_#0000006B_inset]"></div>

        {/* Left Section */}
        <section className="flex-1 text-white p-3 lg:p-6 hidden md:block place-content-center relative">
          <h2 className="text-3xl font-bold mb-2">{changePassword.heading}</h2>
          <h3 className="text-xl font-semibold mb-3">
            {changePassword.secureAccount}
          </h3>
          <p className="text-sm leading-relaxed max-w-[370px]">
            {changePassword.paragraph}
          </p>
        </section>

        {/* Change Password Form */}
        <section className="flex-1 sm:p-3 lg:p-6 rounded-lg md:bg-transparent">
          <h2 className="sm:text-3xl text-lg font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
            {changePassword.change}
            {changePassword.password}
          </h2>
          <p className="sm:text-sm text-[12px] text-gray-600 mb-6 lg:text-gray-700">
            {changePassword.credentials}
          </p>

          <Formik
            initialValues={{
              oldPassword: "",
              newPassword: "",
              confirmPassword: "",
            }}
            validationSchema={changePasswordSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-3 sm:space-y-4">
              <PasswordField
                name="oldPassword"
                placeholder="Old Password"
                show={show.old}
                toggle={() => toggle("old")}
              />
              <PasswordField
                name="newPassword"
                placeholder="New Password"
                show={show.new}
                toggle={() => toggle("new")}
              />
              <PasswordField
                name="confirmPassword"
                placeholder="Confirm Password"
                show={show.confirm}
                toggle={() => toggle("confirm")}
              />

              <Link href="forgot-password" className="text-primary">
                Forgot Password ?
              </Link>

              <RippleButton
                type="submit"
                disabled={isLoading}
                loading={isLoading}
                className="w-full sm:py-6 mt-2 sm:mt-4 rounded-lg"
              >
                {changePassword.updatePassword}
              </RippleButton>
            </Form>
          </Formik>
        </section>
      </div>
    </div>
  );
};

export default ChangePassword;
