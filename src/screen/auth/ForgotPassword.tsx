"use client";

import { FaEnvelope } from "react-icons/fa";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import Link from "next/link";
import { RippleButton } from "@/components/ui/button";
import { texts } from "@/shared/ui-texts/texts";
import { useLazyForgetPassword } from "@/redux/services/account";
import { SuccessModal } from "@/components/comman";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { forgotPasswordSchema } from "@/shared/validations/validationSchema";
import showToast from "@/shared/utils/toast";

const ForgotPassword = () => {
  const { common, forgotPassword } = texts;
  const { width, height } = useWindowSize();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [triggerForgetPassword, { isLoading }] = useLazyForgetPassword();

  const handleSubmit = async (values: { email: string }) => {
    try {
      await triggerForgetPassword({
        email: values.email,
        redirectUrl: "https://gadiyahub.com/reset-password",
      }).unwrap();
      setIsSubmitted(true);
    } catch (error) {
      const err = error as { data?: { messages?: string[] }; status?: number };
      const errorMessage =
        err?.data?.messages?.[0] || "Failed to reset password. Try again.";
      showToast.error(errorMessage);
    }
  };

  return (
    <div className="relative w-full min-h-[92vh] flex max-md:flex-col items-end md:items-center md:justify-center justify-end md:bg-gray-50 max-md:bg-[linear-gradient(90deg,_#20569C_0%,_#1F5498_3.58%,_#1D4E8E_13.94%,_#0B1E36_100%)]
 overflow-hidden md:px-2">
      <h1 className="text-white text-3xl font-semibold w-full px-3 max-md:block hidden pb-2">Welcome to <br /> <span className="text-4xl">GadiyaHub</span></h1>
      <p className="text-white text-sm w-full px-3 max-md:block hidden pb-10">Ready to buy or sell a vehicle?</p>
      {isSubmitted && <Confetti width={width} height={height} />}

      <div className="relative z-10 w-full max-w-6xl overflow-hidden md:border border-gray-300 bg-white max-md:pb-30 px-3 md:shadow rounded-xl max-md:rounded-3xl max-md:rounded-br-none max-md:rounded-bl-none flex flex-row gap-10 md:px-6 py-10">
        <div className="w-[700px] h-[700px] absolute rounded-full -top-[40%] max-md:hidden -left-[38%] min-[850px]:-left-[30%] lg:-left-[17%] bg-gradient-to-tl from-[#20569C] to-[#69A0E7] shadow-[-4px_-6px_46px_0px_#0000006B_inset]"></div>

        <section className="flex-1 text-white p-3 lg:p-10 hidden md:block place-content-center relative z-10">
          <h2 className="text-3xl font-bold mb-2">Forgot Password</h2>
          <h3 className="text-xl font-semibold mb-3">
            {forgotPassword.resetAccount}
          </h3>
          <p className="text-sm leading-relaxed max-w-[370px]">
            {forgotPassword.paragraph}
          </p>
        </section>

        <section className="flex-1 sm:p-3 lg:p-10 rounded-lg md:bg-transparent shadow-none">
          <h2 className="sm:text-3xl text-lg font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
            {forgotPassword.forgot}            {common.password}
          </h2>
          <p className="sm:text-sm text-[12px] text-gray-600 mb-6 lg:text-gray-700">
            {forgotPassword.resetLink}
          </p>

          <Formik
            initialValues={{ email: "" }}
            validationSchema={forgotPasswordSchema}
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="sm:space-y-4 space-y-3">
                <div className="mb-4">
                  <div className="flex relative w-full border border-primary bg-white rounded-lg px-4 place-items-center gap-2 sm:py-4 py-3">
                    <FaEnvelope className="text-gray-600" />
                    <Field
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      className="w-full bg-white border-0 focus:outline-none font-medium"
                    />
                  </div>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-600 text-sm mt-1 px-1"
                  />
                </div>

                <RippleButton
                  type="submit"
                  className="w-full sm:py-6 mt-2 sm:mt-4 rounded-lg"
                  disabled={isLoading}
                  loading={isLoading}
                >
                  {forgotPassword.sendLink}
                </RippleButton>
              </Form>
            )}
          </Formik>

          <p className="text-md text-gray-600 mt-6 text-center sm:text-right">
            {common.backTo}{" "}
            <Link
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              {common.login}
            </Link>
          </p>
        </section>
      </div>

      {isSubmitted && (
        <SuccessModal
          title={forgotPassword.resetSent}
          message={forgotPassword.resetLinkMessage}
          icon="📧"
          buttonText={common.backLogin}
          buttonLink="/login"
        />
      )}
    </div>
  );
};

export default ForgotPassword;
