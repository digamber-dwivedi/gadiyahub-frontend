import React, { Suspense } from "react";
import ResetPasswordClient from "@/screen/auth/ResetPassword";

const ResetPasswordPage = () => {
  return (
    <Suspense fallback={<div>Loading reset form...</div>}>
      <ResetPasswordClient />
    </Suspense>
  );
};

export default ResetPasswordPage;
