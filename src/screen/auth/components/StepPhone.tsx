import { Field, ErrorMessage } from "formik";
import { FaPhoneAlt } from "react-icons/fa";
import { texts } from "@/shared/ui-texts/texts";

export default function StepPhone() {
  const { signup } = texts;

  return (
    <>
      <div className="mb-4 flex relative w-full border max-md:border-b border-primary bg-white rounded-lg px-4 place-items-center gap-2 sm:py-4 py-3">
        <FaPhoneAlt className="text-gray-600" />
        <Field
          type="text"
          name="phone"
          placeholder={signup.phonePlaceholder}
          className="w-full bg-white focus:outline-none border-0 appearance-none font-medium"
          inputMode="numeric"
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (
              !/[0-9]/.test(e.key) &&
              e.key !== "Backspace" &&
              e.key !== "Delete" &&
              e.key !== "ArrowLeft" &&
              e.key !== "ArrowRight" &&
              e.key !== "Tab"
            ) {
              e.preventDefault();
            }
          }}
        />
      </div>
      <ErrorMessage
        name="phone"
        component="div"
        className="text-red-500 text-sm mb-2"
      />
    </>
  );
}
