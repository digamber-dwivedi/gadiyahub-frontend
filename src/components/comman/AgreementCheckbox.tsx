"use client";

import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import React from "react";

type AgreementCheckboxProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};

const AgreementCheckbox: React.FC<AgreementCheckboxProps> = ({
  checked = false,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-2  select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="checkbox checkbox-primary p-[5px]"
      />

      {/* TEXT */}
      <p className="sm:text-[16px] text-sm  max-sm:mt-2 text-black">
        I agree to the{" "}
        <Link
          href={APP_ROUTES.TERMS_CONDITIONS}
          className="underline underline-offset-2 hover:text-primary"
        >
          Terms & Conditions
        </Link>{" "}
        and{" "}
        <Link
          href={APP_ROUTES.PRIVACY_POLICY}
          className="underline underline-offset-2 hover:text-primary"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
};

export default AgreementCheckbox;
