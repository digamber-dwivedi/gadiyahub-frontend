"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { useRouter } from "next/navigation";
import {
  useGetRole,
  useLazyRegister,
  useLazyRegisterWithMobile,
  useLazyVerifyOtp,
} from "@/redux/services/account";
import { OtpType, VerificationType } from "@/types";
import showToast from "@/shared/utils/toast";
import { texts } from "@/shared/ui-texts/texts";
import { RippleButton } from "@/components/ui/button";
import { SuccessModal } from "@/components/comman";
import {
  Step1Schema,
  Step2Schema,
  Step3Schema,
} from "@/shared/validations/validationSchema";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import StepPhone from "./components/StepPhone";
import StepOtp from "./components/StepOtp";
import StepDetails from "./components/StepDetails";
import { signIn } from "next-auth/react";
import { ROLE_TYPE } from "@/shared/constants";

export default function Signup() {
  const { signup, common } = texts;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<any>({});
  const [userId, setUserId] = useState<string>("");
  const [registerWithMobile, { isLoading: registerWithMobileLoading }] =
    useLazyRegisterWithMobile();
  const [verifyOtp, { isLoading: otpLoading }] = useLazyVerifyOtp();
  const [register, { isLoading: registerLoading }] = useLazyRegister();
  const [resendLoading, setResendLoading] = useState<boolean>(false);

  const { width, height } = useWindowSize();
  const { data: getRoleData } = useGetRole({
    RoleType: ROLE_TYPE.WEBSITE_ROLE_TYPE,
  });
  const router = useRouter();

  const handleSubmit = async (values: any) => {
    try {
      if (step === 1) {
        // Step 1: Phone OTP request
        const response = await registerWithMobile({
          Identifier: values.phone,
          VerificationType: VerificationType.SMS,
          OtpType: OtpType.PhoneVerification,
        }).unwrap();

        showToast.success(response.message?.[0] || "OTP sent successfully.");
        const match = response.message?.[0]?.match(/\d{6}/);
        if (match) values.otp = match[0];
        setForm((prev: any) => ({ ...prev, ...values }));
        setStep(2);
      } else if (step === 2) {
        // Step 2: Phone OTP verify
        await verifyOtp({
          identifier: values.phone,
          verificationType: VerificationType.SMS,
          otpType: OtpType.PhoneVerification,
          otp: values.otp,
        }).unwrap();

        showToast.success("Phone OTP verified successfully.");
        setForm((prev: any) => ({ ...prev, ...values }));
        setStep(3);
      } else if (step === 3) {
        // Step 3: Details form
        const res = await register({
          FirstName: values.firstName,
          LastName: values.lastName,
          Email: values.email,
          Password: values.password,
          MobileNumber: values.phone,
          UserRoleId: values.roleId,
        }).unwrap();
        if (!values.email) {
          const loginRes = await signIn("credentials", {
            redirect: false,
            email: values.phone,
            password: values.password,
          });

          if (loginRes?.ok) {
            showToast.success(
              res?.message[0] || "Your account has been created successfully.",
            );
            router.push("/");
          } else {
            showToast.error(
              loginRes?.error || "Login failed after registration",
            );
          }
        } else {
          setUserId(res?.data);
          showToast.success(res?.message[1]);
          setForm((prev: any) => ({ ...prev, ...values }));
          setStep(4);
        }
      } else if (step === 4) {
        // Step 4: Email OTP verify + Register
        await verifyOtp({
          identifier: values.email,
          verificationType: VerificationType.Email,
          otpType: OtpType.EmailVerification,
          otp: values.emailOtp,
          userId: userId,
        }).unwrap();
        showToast.success("Email OTP verified successfully.");
        const loginRes = await signIn("credentials", {
          redirect: false,
          email: values.email,
          password: values.password,
        });

        if (loginRes?.ok) {
          router.push("/");
        } else {
          showToast.error(loginRes?.error || "Login failed after registration");
        }
      }
    } catch (error: any) {
      if (error?.status == 429) {
        showToast.error(error?.data?.error || "Something went wrong");
      } else {
        showToast.error(error?.data?.messages?.[0] || "Something went wrong");
      }
    }
  };

  // Resend OTP handler for both phone (step 2) and email (step 4)
  const resendOtp = async () => {
    try {
      setResendLoading(true);
      if (step === 2) {
        const phone = form.phone;
        if (!phone) {
          showToast.error("Phone number not available to resend OTP.");
          return;
        }
        const resp = await registerWithMobile({
          Identifier: phone,
          VerificationType: VerificationType.SMS,
          OtpType: OtpType.PhoneVerification,
        }).unwrap();
        showToast.success(resp.message?.[0] || "OTP resent to phone.");
        return resp;
      }

      if (step === 4) {
        const email = form.email;
        if (!email) {
          showToast.error("Email not available to resend OTP.");
          return;
        }
        const resp = await registerWithMobile({
          Identifier: email,
          VerificationType: VerificationType.Email,
          OtpType: OtpType.EmailVerification,
        }).unwrap();

        showToast.success(resp.message?.[0] || "OTP resent to email.");
        return resp;
      }
    } catch (error: any) {
      if (error?.status === 429) {
        showToast.error(error?.data?.error || "Too many requests. Try later.");
      } else {
        showToast.error(error?.data?.messages?.[0] || "Failed to resend OTP.");
      }
      throw error;
    } finally {
      setResendLoading(false);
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

      {step === 5 && <Confetti width={width} height={height} />}
      <div className="relative z-10 w-full max-w-6xl overflow-hidden md:border border-gray-300 bg-white px-3 md:shadow rounded-xl max-md:rounded-3xl max-md:rounded-br-none max-md:rounded-bl-none flex flex-row gap-10 md:px-6 py-10">
        <div className="w-[700px] h-[118%] absolute rounded-full -top-[10.5%] max-md:hidden -left-[38%] min-[850px]:-left-[30%] lg:-left-[19%] bg-gradient-to-tl from-[#20569C] to-[#69A0E7] shadow-[-4px_-6px_46px_0px_#0000006B_inset]"></div>

        {/* Welcome Section */}
        <section className="flex-1 text-white p-3 lg:p-10 hidden md:block place-content-center relative z-10">
          <h2 className="text-3xl font-bold mb-2">{common.welcome}</h2>
          <h3 className="text-xl font-semibold mb-3">{signup.joinTitle}</h3>
          <p className="text-sm leading-relaxed max-w-[370px]">
            {signup.joinDescription}
          </p>
        </section>

        {/* Form Section */}
        <section className="flex-1 sm:p-3 lg:p-10 rounded-lg md:bg-transparent shadow-none">
          <h2 className="sm:text-3xl text-lg font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
            {signup.signUp}
          </h2>
          <p className="sm:text-sm text-[12px] text-gray-600 mb-6 lg:text-gray-700">
            {signup.signUpSubtext}
          </p>

          <Formik
            initialValues={{
              phone: form.phone || "",
              otp: form.otp || "",
              firstName: form.firstName || "",
              lastName: form.lastName || "",
              email: form.email || "",
              emailOtp: form.emailOtp || "",
              roleId: form.roleId || "",
              password: form.password || "",
              confirmPassword: form.confirmPassword || "",
            }}
            enableReinitialize
            validationSchema={
              step === 1 ? Step1Schema : step === 2 ? Step2Schema : Step3Schema
            }
            onSubmit={handleSubmit}
          >
            <Form>
              {step === 1 && <StepPhone />}
              {step === 2 && (
                <StepOtp
                  name="otp"
                  onResend={resendOtp}
                  resendLoading={resendLoading}
                />
              )}
              {step === 3 && <StepDetails roles={getRoleData?.data || []} />}
              {step === 4 && (
                <StepOtp
                  name="emailOtp"
                  onResend={resendOtp}
                  resendLoading={resendLoading}
                />
              )}

              {step === 5 && (
                <SuccessModal
                  title={common.congratulations}
                  message={signup.successfullyRegistered}
                  icon="🎉"
                  buttonText={common.continue}
                  onClick={() => router.push("/login")}
                />
              )}

              {step !== 5 && (
                <RippleButton
                  type="submit"
                  loading={
                    step === 1
                      ? registerWithMobileLoading
                      : step === 2 || step === 4
                        ? otpLoading
                        : registerLoading
                  }
                  className="w-full sm:py-6 mt-2 sm:mt-4 rounded-lg uppercase"
                >
                  {signup.register}
                </RippleButton>
              )}
            </Form>
          </Formik>

          {step === 1 && (
            <>
              <div className="my-4 flex items-center">
                <div className="flex-grow border-t border-gray-500"></div>
                <span className="mx-4 text-gray-600 font-semibold">
                  {signup.or}
                </span>
                <div className="flex-grow border-t border-gray-500"></div>
              </div>

              <div className="flex flex-row items-center justify-center gap-4">
                <button
                  onClick={() => signIn("google")}
                  className="flex items-center justify-center gap-2 max-md:w-fit border border-primary max-md:text-xl text-sm rounded-lg px-4 py-3 w-full hover:bg-gray-100"
                >
                  <FcGoogle />
                  <span className="font-medium text-primary hidden lg:block">
                    {signup.signUpWithGoogle}
                  </span>
                </button>
                <button
                  onClick={() => signIn("facebook", { callbackUrl: "/" })}
                  className="flex items-center justify-center gap-2 max-md:w-fit border border-primary max-md:text-xl text-sm rounded-lg px-4 py-3 w-full hover:bg-gray-100"
                >
                  <FaFacebookF className="text-blue-700" />
                  <span className="font-medium text-primary hidden lg:block">
                    {signup.signUpWithFacebook}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* Already have account */}
          {step !== 5 && (
            <p className="text-md text-gray-600 mt-6 text-center sm:text-left">
              {signup.haveAccount}{" "}
              <a
                href="/login"
                className="text-primary font-semibold hover:underline"
              >
                {signup.signIn}
              </a>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
