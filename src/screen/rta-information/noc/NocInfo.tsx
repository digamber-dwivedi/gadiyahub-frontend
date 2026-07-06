"use client"
import { DetailsForm, SectionWrapper } from '@/components/comman'
import { useUserFormSubmition } from '@/redux/services/content'
import { FORM_DEFINITION_IDS } from '@/shared/constants/contentId'
import showToast from '@/shared/utils/toast'
import { userDetailSchema } from '@/shared/validations/validationSchema'
import { useRouter } from 'next/navigation'
import React from 'react'

const NocInfo = () => {
    const introPoints = [
        "A No Objection Certificate (NOC) means that there are no pending challans, taxes, fitness issues, or permits on the vehicle.",
        "The RTO issues the certificate only when there are no pending documents or dues."
    ]
    const whenRequiredPoints = [
        "When transferring or re-registering a vehicle in another state.",
        "When transferring vehicle ownership (selling/purchasing) to a buyer in another state.",
        "When selling a vehicle to a customer in another state, all pending dues such as tax, challans, fitness, and permits must be cleared first.",
        "After that, the RTO issues the NOC, which allows the vehicle to be registered in the new state.",
        "In some states, even if the vehicle is being transferred from one district to another, an NOC is required."
    ]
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
        router.push("/new-vehicle");
    };
    return (
        <SectionWrapper className="!bg-white !border-0 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
                <h2 className="text-lg md:text-xl lg:text-3xl font-bold text-transparent items-center gap-2 bg-gradient-to-r from-primary to-secondary bg-clip-text inline-flex">
                    📝 NOC (No Objection Certificate)
                </h2>

                {/* Intro Section */}
                <div className="mt-4">
                    <h3 className="text-primary font-semibold">🔹 Introduction</h3>
                    <ul className="list-disc ml-6 mt-2 space-y-2 text-gray-700 max-lg:text-sm">
                        {introPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>

                {/* When Required Section */}
                <div className="mt-4">
                    <h3 className="text-primary font-semibold">When is NOC Required?</h3>
                    <ul className="list-disc ml-6 mt-2 space-y-2 text-gray-700 max-lg:text-sm">
                        {whenRequiredPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>
                {/* Action Buttons */}
                <div className="mt-0 md:mt-8 flex flex-wrap gap-4">
                    <button onClick={handleRedirect} className="cursor-pointer bg-gradient-to-r from-primary to-secondary text-white mt-4 p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl shadow-md hover:scale-105 transition-transform">
                        View New Vehicles »
                    </button>
                </div>
            </div>

            {/* Right: Form Section */}
            <div className="md:flex-1 w-full">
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

export default NocInfo