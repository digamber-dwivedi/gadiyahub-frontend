"use client"
import { DetailsForm, SectionWrapper } from "@/components/comman";
import { useUserFormSubmition } from "@/redux/services/content";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { userDetailSchema } from "@/shared/validations/validationSchema";
import { useRouter } from "next/navigation";
import React from "react";

const VehicleTaxInfo = () => {
    const [submitUserForm] = useUserFormSubmition();

    const handleFormSubmit = async (values: any) => {
        const payload = {
            formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_INSURANCE,
            submittedDataJson: JSON.stringify({
                name: values.fullName,
                email: values.email,
                address: values.address,
            }),
            phoneNumber: values.phone,
            description: "",
        };

        try {
            const response = await submitUserForm(payload);
            if (response?.data?.succeeded) {
                showToast.success(
                    response?.data?.message[0] || "Form submitted successfully"
                );
                return true;
            } else {
                showToast.error("Failed to submit form");
                return false;
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            showToast.error("Something went wrong");
            return false;
        }
    };
    const router = useRouter();

    const handleRedirect = () => {
        router.push("/vehicle-insurance");
    };
    return (
        <SectionWrapper className="!bg-white !border-0">
            <div className="grid md:grid-cols-2 gap-4 lg:gap-10 items-center">

                {/* Left: Vehicle Information Section */}
                <div>
                    <h2 className="text-lg md:text-xl lg:text-3xl font-bold text-primary mb-2 sm:mb-4">
                        🚛 What is Road Tax?
                    </h2>

                    <ul className="space-y-2 lg:space-y-4 text-gray-700">
                        <li className="max-lg:text-sm">
                            Road Tax is a mandatory charge that every commercial vehicle owner must pay to the{" "}
                            <span className="font-semibold">RTO (Regional Transport Office)</span>.
                        </li>
                        <li className="max-lg:text-sm">
                            The state government collects this tax to fund road construction, maintenance, and better transport facilities.
                        </li>
                        <li className="max-lg:text-sm">
                            The road tax amount depends on vehicle type, weight, passenger capacity, and state policies.
                        </li>
                        <div className="bg-indigo-50 border-l-4 border-indigo-400 p-2 mt-6">
                            <li className="max-lg:text-sm">
                                ✅ Get the <span className="font-semibold">best offers</span> on buying & selling New or Used Vehicles
                            </li>
                            <li className="max-lg:text-sm">
                                ✅ Get the <span className="font-semibold">lowest discounts</span> on Insurance (Renewal & New Policies)
                            </li>
                            <li className="max-lg:text-sm">
                                ✅ Apply easily for a Loan on New & Used Vehicles
                            </li>
                            <li className="max-lg:text-sm">
                                ✅ Share your requirement and our team will contact you soon
                            </li>
                        </div>
                    </ul>

                    <button onClick={handleRedirect} className=" max-md:hidden cursor-pointer bg-gradient-to-r from-primary to-secondary text-white mt-4 p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl shadow-md hover:scale-105 transition-transform">
                        Check Insurance »
                    </button>

                </div>

                {/* Right: Form Section */}
                <DetailsForm
                    title="Fill Details"
                    subheading="Get the best offers on Vehicle Tax, Loans & Insurance. Whether you’re buying, selling, or renewing a policy – fill the form and get instant discounts."
                    buttonText="Get Best Offers"
                    initialValues={{ fullName: "", email: "", phone: "", address: "" }}
                    validationSchema={userDetailSchema}
                    handleFormSubmit={(values) => handleFormSubmit(values)}
                />
            </div>
        </SectionWrapper>
    )
}

export default VehicleTaxInfo
