"use client";
import { Formik, Form } from "formik";
import FormField from "@/components/form/FormField";

import { ProfileFormProps } from "../type";
import { FiUser, FiUsers, FiSave } from "react-icons/fi";
import { profileSchema } from "@/shared/validations/validationSchema";

const ProfileForm: React.FC<ProfileFormProps> = ({
  user,
  data,
  genders,
  roles,
  isEditing,
  handleSubmit,
}) => {
  return (
    <Formik
      enableReinitialize
      initialValues={{
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        dob: user?.dob?.substring(0, 10) || "",
        gender: user?.gender || "",
        roleId: data?.data?.userRoleId?.toLowerCase() || "",
      }}
      validationSchema={profileSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, isValid, dirty }) => (
        <Form className="w-full mx-auto">
          {/* Main Form Content */}

          {/* Left Column - Personal Information */}
          <div className="bg-white rounded-3xl transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <FormField
                name="firstName"
                label="First Name"
                disabled={!isEditing}
                className="text-sm py-2"
              />

              <FormField
                name="lastName"
                label="Last Name"
                disabled={!isEditing}
                className="text-sm py-2"
              />

              <FormField
                name="dob"
                label="Date of Birth"
                type="date"
                disabled={!isEditing}
                className="text-sm py-2"
              />

              <FormField
                name="gender"
                label="Gender"
                as="select"
                options={genders || []}
                disabled={!isEditing}
                className="text-sm py-2"
              />
            </div>
          </div>

          {/* Right Column - Role Information */}
          {/* <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl transition-all duration-300 p-3 sm:p-4 h-full">
                <div className="flex items-center space-x-2 mb-6 max-sm:hidden">
                  <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
                    <FiUsers className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-sm md:text-lg font-semibold text-gray-800">
                      Role Information
                    </h2>
                    <p className="text-gray-500 text-xs">Your system role</p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <FormField
                    name="roleId"
                    label="Role"
                    as="select"
                    options={roles?.data || []}
                    disabled={!isEditing}
                    className="text-sm py-2"
                  />

                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-3 border border-gray-200">
                    <h4 className="font-semibold text-gray-700 text-xs mb-1">
                      About Roles
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Your role determines the permissions and access levels
                      within the system. Contact administrator for role changes.
                    </p>
                  </div>
                </div>
              </div>
            </div> */}

          {/* Enhanced Action Button (no framer-motion) */}
          {isEditing && dirty && (
            <div className="flex justify-end pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !isEditing || !isValid || !dirty}
                  className={`
                    relative px-6 py-3 rounded-xl font-semibold text-white 
                    transition-all duration-300 overflow-hidden text-sm
                    flex items-center space-x-2 min-w-[140px] justify-center
                    ${
                      isSubmitting || !isEditing || !isValid || !dirty
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-500 to-purple-600 shadow-blue-500/25"
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <FiSave className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default ProfileForm;
