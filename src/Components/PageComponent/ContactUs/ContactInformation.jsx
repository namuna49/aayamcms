import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdPhone, MdEmail, MdLocationOn } from "react-icons/md";

const schema = Yup.object().shape({
  contactnumber: Yup.array()
    .of(
      Yup.string()
        .matches(/^[0-9+\-\s()]+$/, "Invalid phone number format")
        .required("Phone number is required")
    )
    .min(1, "At least one contact number is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  location: Yup.string().required("Location is required"),
});

export default function ContactInformation() {
  const { data, loading, error, refetch } = useGetData("contactus");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!contactItem) {
        toast.error("No contact information found to update!");
        return;
      }

      await patchData(`contactus/${contactItem.id}`, values);
      toast.success("Contact information updated successfully!");
      setShowUpdateForm(false);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Us Information
          </h3>
          <p className="text-sm text-gray-600">
            Update contact information including phone numbers, email, and
            location.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!contactItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No contact information found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial contact information entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  contactnumber: contactItem?.contactnumber || [""],
                  email: contactItem?.email || "",
                  location: contactItem?.location || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, values }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Contact Numbers *
                      </label>
                      <FieldArray name="contactnumber">
                        {({ push, remove }) => (
                          <div className="space-y-3">
                            {values.contactnumber.map((_, index) => (
                              <div
                                key={index}
                                className="flex gap-2 items-start"
                              >
                                <div className="flex-1">
                                  <Field
                                    name={`contactnumber.${index}`}
                                    type="text"
                                    placeholder="+1 (555) 123-4567"
                                    className="border border-gray-300 px-4 py-2 rounded-md outline-0 w-full"
                                  />
                                  <ErrorMessage
                                    name={`contactnumber.${index}`}
                                    component="div"
                                    className="text-red-500 text-sm mt-1"
                                  />
                                </div>
                                {values.contactnumber.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="h-10 w-10 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded-md transition-colors mt-1"
                                  >
                                    <svg
                                      className="w-4 h-4"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => push("")}
                              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              Add Another Number
                            </button>
                          </div>
                        )}
                      </FieldArray>
                      <ErrorMessage
                        name="contactnumber"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Email Address *
                      </label>
                      <Field
                        name="email"
                        type="email"
                        placeholder="contact@example.com"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Location *
                      </label>
                      <Field
                        as="textarea"
                        name="location"
                        rows="3"
                        placeholder="Enter full address or location details"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="location"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Contact Info"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowUpdateForm(false)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            ) : (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <MdPhone className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Contact Numbers
                        </h4>
                      </div>
                      <div className="space-y-2 ml-2">
                        {contactItem.contactnumber.map((number, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            <a
                              href={`tel:${number}`}
                              className="text-gray-700 hover:text-red-600 transition-colors text-lg"
                            >
                              {number}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <MdEmail className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Email Address
                        </h4>
                      </div>
                      <div className="ml-2">
                        <a
                          href={`mailto:${contactItem.email}`}
                          className="text-gray-700 hover:text-red-600 transition-colors text-lg"
                        >
                          {contactItem.email}
                        </a>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <MdLocationOn className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Location
                        </h4>
                      </div>
                      <div className="ml-2">
                        <p className="text-gray-700 leading-relaxed text-lg">
                          {contactItem.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Contact Info
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
