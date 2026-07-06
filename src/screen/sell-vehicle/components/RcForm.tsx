import React from "react";
import { LiaCarSideSolid } from "react-icons/lia";
import { formatRcInput } from "@/shared/utils/rcUtils";
import { RcFormProps } from "../type";
import FormInput from "./form/FormInput";
import AppImage from "@/components/comman/AppImage";
import PageHeading from "./ui/PageHeading";

export default function RcForm({ rc, setRc, error, setError }: RcFormProps) {
  const handleChange = (value: string) => {
    setRc(formatRcInput(value));
    if (!formatRcInput(value)) {
      setError("Please enter a valid RC number.");
    } else {
      setError("");
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <PageHeading
          title={"Rc Number"}
          subtitle="Sell Your Vehicle And Get The Best Price"
        />
      </div>

      <FormInput
        label="Registration Number (RC)*"
        value={rc}
        onChange={handleChange}
        type="text"
        placeholder="HR-21-AA-0000"
        error={error}
        Icon={LiaCarSideSolid}
      />
      <div className="space-y-4 mt-8">
        {[
          { icon: "best-price", text: "Get The Best Price for Your Vehicles." },
          { icon: "sell-from-home", text: "Sell Your Vehicle From Home." },
          { icon: "verify-buyer", text: "Verified Vehicles Buyers." },
        ].map(({ icon, text }, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
          >
            <span className="w-12 h-12 p-2 bg-gray-50 rounded-full border border-gray-300 flex items-center justify-center shadow">
              <AppImage
                src={`/assets/ic_sell/${icon}.svg`}
                alt={icon}
                width={28}
                height={28}
                className="object-contain"
                wrapperClassName="w-7 h-7"
                skeletonClassName="rounded-full bg-gray-200"
              />
            </span>
            <p className="text-primary text-sm font-semibold">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
