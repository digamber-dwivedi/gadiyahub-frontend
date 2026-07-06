import { Field, ErrorMessage } from "formik";
import React, { useEffect, useState } from "react";

type Props = {
  name?: string;
  onResend?: () => Promise<any>;
  resendLoading?: boolean;
};

export default function StepOtp({
  name = "otp",
  onResend,
  resendLoading,
}: Props) {
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    let timer: number | undefined;
    if (cooldown > 0) {
      timer = window.setInterval(() => setCooldown((c) => c - 1), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [cooldown]);

  const handleResend = async () => {
    if (!onResend) return;
    try {
      await onResend();
      setCooldown(30);
    } catch (err) {
      console.log("err", err);
    }
  };

  return (
    <div>
      <Field
        name={name}
        type="text"
        placeholder="Enter OTP"
        className="w-full border max-md:border-b border-primary text-sm focus:outline-primary rounded-lg px-4 py-3 mb-2"
      />
      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-sm mb-2"
      />

      <div className="flex items-center justify-between mt-2">
        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0 || resendLoading}
          className={`text-sm font-medium px-3 py-2 rounded-lg ${
            cooldown > 0 || resendLoading
              ? "opacity-50 cursor-not-allowed"
              : "hover:underline text-primary"
          }`}
        >
          {resendLoading
            ? "Sending..."
            : cooldown > 0
            ? `Resend in ${cooldown}s`
            : "Resend OTP"}
        </button>

        <span className="text-xs text-gray-500">
          Didn't receive it? Try resend.
        </span>
      </div>
    </div>
  );
}
