"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaFacebookF, FaLock, FaCheckCircle } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { useRouter } from "next/navigation";
import showToast from "@/shared/utils/toast";
import { RippleButton } from "@/components/ui/button";
import { texts } from "@/shared/ui-texts/texts";
import { LoginSchema } from "@/shared/validations/validationSchema";
import { HiDevicePhoneMobile } from "react-icons/hi2";

const Login = () => {
  const { login, signup } = texts;
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // 🔹 NEW: state for welcome popup
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  const handleLogin = async (values: { email: string; password: string }) => {
    try {
      setIsLoading(true);
      const sanitizedEmail = values.email.trim().replace(/\s+/g, "");
      const sanitizedPassword = values.password.trim().replace(/\s+/g, "");
      const res = await signIn("credentials", {
        redirect: false,
        email: sanitizedEmail,
        password: sanitizedPassword,
      });

      if (res?.ok) {
        setShowWelcomePopup(true);
        setTimeout(() => {
          router.push("/");
        }, 1800);
      } else {
        showToast.error(res?.error || "Invalid credentials");
      }
    } catch (error) {
      showToast.error("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-[92vh] flex max-md:flex-col items-end md:items-center md:justify-center justify-end md:bg-gray-50 max-md:bg-[linear-gradient(90deg,_#20569C_0%,_#1F5498_3.58%,_#1D4E8E_13.94%,_#0B1E36_100%)] overflow-hidden md:px-2">
      {showWelcomePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-[90%] p-6 text-center animate-[fadeIn_0.25s_ease-out]">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <FaCheckCircle className="text-3xl text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-1">
              Welcome to GadiyaHub 👋
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              India’s first multi-category vehicle platform. You’re successfully
              logged in.
            </p>
            <RippleButton
              type="button"
              className="w-full rounded-lg"
              onClick={() => router.push("/")}
            >
              Continue to Home
            </RippleButton>
          </div>
        </div>
      )}

      <h1 className="text-white text-3xl font-semibold w-full px-3 max-md:block hidden pb-2">
        Welcome to <br /> <span className="text-4xl">GadiyaHub</span>
      </h1>
      <p className="text-white text-sm w-full px-3 max-md:block hidden pb-4">
        Ready to buy or sell a vehicle?
      </p>

      <div className="relative z-10 w-full max-w-6xl overflow-hidden md:border border-gray-300 bg-white px-3 md:shadow rounded-xl max-md:rounded-3xl max-md:rounded-br-none max-md:rounded-bl-none flex flex-row gap-10 md:px-6 py-8">
        <div className="w-[700px] h-[118%] absolute rounded-full -top-[9.5%] max-md:hidden -left-[38%] min-[850px]:-left-[30%] lg:-left-[18%] bg-gradient-to-tl from-[#20569C] to-[#69A0E7] shadow-[-4px_-6px_46px_0px_#0000006B_inset]"></div>

        {/* Left Section */}
        <section className="flex-1 text-white relative z-10 p-3 md:p-6 lg:p-10 hidden md:block place-content-center">
          <h2 className="text-3xl font-bold mb-2">{login.welcomeMessage}</h2>
          <h3 className="text-xl font-semibold mb-3">{login.buyOrSell}</h3>
          <p className="text-sm leading-relaxed max-w-[370px]">
            {login.subHeading}
          </p>
        </section>

        {/* Login Form */}
        <section className="flex-1 max-md:pb-0 sm:p-3 lg:p-10 rounded-lg md:bg-transparent shadow-none">
          <h2 className="sm:text-3xl text-2xl font-bold mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
            Login
          </h2>
          <p className="sm:text-sm text-[12px] text-gray-600 mb-6 lg:text-gray-700">
            Access your account and get started with your vehicle journey.
          </p>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={handleLogin}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4" method="POST">
                <div className="flex relative border max-md:border-b border-primary bg-white rounded-lg px-4 place-items-center gap-2 py-3">
                  <HiDevicePhoneMobile className="text-gray-600" />
                  <Field
                    type="text"
                    name="email"
                    placeholder="Email address or mobile number"
                    className="w-full bg-white border-0 focus:outline-none font-medium"
                  />
                </div>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />

                <div className="flex relative border max-md:border-b border-primary bg-white rounded-lg px-4 place-items-center gap-2 py-3">
                  <FaLock className="text-gray-600" />
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full bg-white border-0 focus:outline-none font-medium"
                  />
                  <div
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer"
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible className="text-gray-600 text-2xl" />
                    ) : (
                      <AiOutlineEye className="text-gray-600 text-2xl" />
                    )}
                  </div>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm"
                />

                <div className="text-end">
                  <Link
                    href="/forgot-password"
                    className="text-primary font-semibold hover:underline text-sm"
                  >
                    {login.forgotPassword}
                  </Link>
                </div>

                <RippleButton
                  type="submit"
                  className="w-full sm:py-6 mt-2 rounded-lg uppercase"
                  disabled={isLoading || isSubmitting}
                  loading={isLoading || isSubmitting}
                >
                  {login.heading}
                </RippleButton>
              </Form>
            )}
          </Formik>

          {/* Social login buttons */}
          <div className="my-4 flex items-center">
            <div className="flex-grow border-t border-gray-500"></div>
            <span className="mx-4 text-gray-600 font-semibold">
              {signup.or}
            </span>
            <div className="flex-grow border-t border-gray-500"></div>
          </div>

          {/* Social Login */}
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
              onClick={() => signIn("facebook")}
              className="flex items-center justify-center gap-2 max-md:w-fit border border-primary max-md:text-xl text-sm rounded-lg px-4 py-3 w-full hover:bg-gray-100"
            >
              <FaFacebookF className="text-blue-700" />
              <span className="font-medium text-primary hidden lg:block">
                {signup.signUpWithFacebook}
              </span>
            </button>
          </div>

          <p className="text-md text-gray-600 mt-6 text-center sm:text-left">
            {login.signUpPrompt}{" "}
            <Link
              href="/signup"
              className="text-primary font-semibold hover:underline"
            >
              {signup.signUp}
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default Login;
