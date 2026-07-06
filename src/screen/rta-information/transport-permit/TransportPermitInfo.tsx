"use client"
import { DetailsForm, SectionWrapper } from "@/components/comman";
import { useUserFormSubmition } from "@/redux/services/content";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { userDetailSchema } from "@/shared/validations/validationSchema";
import { useRouter } from "next/navigation";
import React from "react";

const TransportPermitInfo = () => {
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
                        🚛 Issuing Transport Permits – Complete Guide
                    </h2>

                    <ul className="space-y-2 lg:space-y-4 text-gray-700">
                        <li className="max-lg:text-sm">
                            A Transport Permit is an official permission given by the <span className="font-semibold">RTO (Regional Transport Office)</span>. It allows commercial vehicles to carry goods or passengers in a specific area, state, or route legally.
                        </li>
                        <li className="max-lg:text-sm max-sm:hidden">
                            Driving a commercial vehicle without a valid permit is illegal and can lead to heavy fines.
                        </li>
                        <div className="bg-indigo-50 border-l-4 border-indigo-400 p-2 mt-6">
                            <li className="max-lg:text-sm">
                                To get a permit, a <span className="font-semibold">valid insurance is mandatory</span>.
                            </li>
                            <li className="max-lg:text-sm">
                                We provide the <span className="font-semibold">best deals</span> for new and renewal insurance policies.
                            </li>
                            <li className="max-lg:text-sm">
                                Fill your details in the form, and our team will contact you soon.
                            </li>
                        </div>
                    </ul>

                    <p className="mt-4 text-primary italic max-lg:text-sm max-lg:hidden">
                        "Learn what insurance is, why it is needed, and how the claim process works. Find all the details below 👇"
                    </p>

                    <button onClick={handleRedirect} className=" max-md:hidden cursor-pointer bg-gradient-to-r from-primary to-secondary text-white mt-4 p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl shadow-md hover:scale-105 transition-transform">
                        All Insurance Details »
                    </button>

                </div>

                {/* Right: Form Section */}
                <DetailsForm
                    title="Fill Details"
                    subheading="Get the best discounts on insurance for Cars, Trucks, Buses, Tata Ace & Pickups – whether it’s a new policy or a renewal! Fill the form and get your offer instantly."
                    buttonText="Get Best Offer"
                    initialValues={{ fullName: "", email: "", phone: "", address: "" }}
                    validationSchema={userDetailSchema}
                    handleFormSubmit={(values) => handleFormSubmit(values)}
                />
            </div>
        </SectionWrapper>
    )
}

export default TransportPermitInfo