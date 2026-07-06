import InsuranceDocs from "@/screen/rta-information/RC_Insurance_PUC_Docs/InsuranceDocs";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-screen bg-white">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-gray-600 text-sm">Loading GadiyaHub...</p>
            </div>
          </div>
        }
      >
        <InsuranceDocs />
      </Suspense>
    </>
  );
};

export default page;
