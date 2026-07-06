"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaLock } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { RippleButton } from "@/components/ui/button";
import { texts } from "@/shared/ui-texts/texts";
import { useLazyResetPassword } from "@/redux/services/account";
import { SuccessModal } from "@/components/comman";
import showToast from "@/shared/utils/toast";
import { resetPasswordSchema } from "@/shared/validations/validationSchema";
import { signOut } from "next-auth/react";

const ResetPassword = () => {
  const { common, resetPassword } = texts;
  const search = typeof window !== "undefined" ? window.location.search : "";
  const token = search.startsWith("?") ? search.slice(1) : search;

  const [show, setShow] = useState({ new: false, confirm: false });
  const [isReset, setIsReset] = useState(false);
  const { width, height } = useWindowSize();

  const [triggerResetPassword, { isLoading }] = useLazyResetPassword();

  const handleSubmit = async (values: any) => {
    try {
      const res = await triggerResetPassword({
        newPassword: values.newPassword,
        token,
      }).unwrap();
      showToast.success(res?.message[0] || "Password reset successful");
      signOut({ callbackUrl: "/login" });
      setIsReset(true);
    } catch (error: any) {
      const errorMessage =
        error?.data?.messages?.[0] || "Failed to reset password. Try again.";
      showToast.error(errorMessage);
    }
  };

  return (
    <div
      className="relative w-full min-h-[92vh] flex max-md:flex-col items-end md:items-center md:justify-center justify-end md:bg-gray-50 max-md:bg-[linear-gradient(90deg,_#20569C_0%,_#1F5498_3.58%,_#1D4E8E_13.94%,_#0B1E36_100%)]
 overflow-hidden md:px-2"
    >
      <h1 className="text-white text-3xl font-semibold w-full px-3 max-md:block hidden pb-2">
        Welcome to <br /> <span className="text-4xl">GadiyaHub</span>
      </h1>
      <p className="text-white text-sm w-full px-3 max-md:block hidden pb-10">
        Ready to buy or sell a vehicle?
      </p>
      {isReset && <Confetti width={width} height={height} />}

      <div className="relative z-10 w-full max-w-6xl overflow-hidden md:border border-gray-300 bg-white pb-20 px-3 md:shadow rounded-xl max-md:rounded-3xl max-md:rounded-br-none max-md:rounded-bl-none flex flex-row gap-10 md:px-6 py-10">
        <div className="w-[700px] h-[700px] absolute rounded-full -top-[50px] max-md:hidden -left-[38%] min-[850px]:-left-[30%] lg:-left-[17%] bg-gradient-to-tl from-[#20569C] to-[#69A0E7] shadow-[-4px_-6px_46px_0px_#0000006B_inset]"></div>

        <section className="flex-1 text-white p-3 lg:p-10 hidden md:block relative z-10 place-content-center">
          <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
          <h3 className="text-xl font-semibold mb-3">Set a new password</h3>
          <p className="text-sm leading-relaxed max-w-[370px]">
            {resetPassword.instructions}
          </p>
        </section>

        {/* Reset Form */}
        <section className="flex-1 sm:p-3 lg:p-6 rounded-lg md:bg-transparent shadow-none">
          <h2 className="sm:text-3xl text-lg font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
            Reset Password
          </h2>
          <p className="sm:text-sm text-[12px] text-gray-600 mb-6 lg:text-gray-700">
            {resetPassword.passwordRequirements}
          </p>

          <Formik
            initialValues={{
              newPassword: "",
              confirmPassword: "",
            }}
            validationSchema={resetPasswordSchema}
            onSubmit={handleSubmit}
          >
            {({ values }) => (
              <Form className="sm:space-y-4 space-y-3">
                {/* New Password */}
                <div className="mb-4">
                  <div className="flex relative w-full border border-primary bg-white rounded-lg px-4 place-items-center gap-2 sm:py-4 py-3">
                    <FaLock className="text-gray-600" />
                    <Field
                      type={show.new ? "text" : "password"}
                      name="newPassword"
                      placeholder="New Password"
                      className="w-full bg-white border-0 focus:outline-none font-medium"
                    />
                    <div
                      onClick={() =>
                        setShow((prev) => ({ ...prev, new: !prev.new }))
                      }
                      className="cursor-pointer"
                    >
                      {show.new ? (
                        <AiOutlineEyeInvisible className="text-gray-600 text-2xl" />
                      ) : (
                        <AiOutlineEye className="text-gray-600 text-2xl" />
                      )}
                    </div>
                  </div>
                  <ErrorMessage
                    name="newPassword"
                    component="div"
                    className="text-red-600 text-sm ml-2 mt-1"
                  />
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <div className="flex relative w-full border border-primary bg-white rounded-lg px-4 place-items-center gap-2 sm:py-4 py-3">
                    <FaLock className="text-gray-600" />
                    <Field
                      type={show.confirm ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      className="w-full bg-white border-0 focus:outline-none font-medium"
                    />
                    <div
                      onClick={() =>
                        setShow((prev) => ({ ...prev, confirm: !prev.confirm }))
                      }
                      className="cursor-pointer"
                    >
                      {show.confirm ? (
                        <AiOutlineEyeInvisible className="text-gray-600 text-2xl" />
                      ) : (
                        <AiOutlineEye className="text-gray-600 text-2xl" />
                      )}
                    </div>
                  </div>
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-red-600 text-sm ml-2 mt-1"
                  />
                </div>

                {/* Submit Button */}
                <RippleButton
                  type="submit"
                  disabled={isLoading}
                  loading={isLoading}
                  className="w-full sm:py-6 mt-2 sm:mt-4 rounded-lg"
                >
                  {resetPassword.resetPassword}
                </RippleButton>
              </Form>
            )}
          </Formik>
        </section>
      </div>

      {isReset && (
        <SuccessModal
          title={resetPassword.successTitle}
          message={resetPassword.successMessage}
          icon="✅"
          buttonText={common.goToLogin}
          buttonLink="/login"
        />
      )}
    </div>
  );
};

export default ResetPassword;
