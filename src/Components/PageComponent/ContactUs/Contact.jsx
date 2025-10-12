import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import {
  MdDelete,
  MdAdd,
  MdPhone,
  MdEmail,
  MdLocationOn,
} from "react-icons/md";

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

export default function Contact() {
  const { data, loading, error, refetch } = useGetData("contactus");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`contactus/${id}`);
      toast.success("Contact information deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editItem) {
        await patch("contactus", editItem.id, values);
        setEditItem(null);
        toast.success("Contact information updated successfully!");
      } else {
        await post("contactus", values);
        toast.success("Contact information created successfully!");
      }
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Operation failed!");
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
            Manage contact information including phone numbers, email, and
            location.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                contactnumber: editItem ? editItem.contactnumber : [""],
                email: editItem ? editItem.email : "",
                location: editItem ? editItem.location : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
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
                            <div key={index} className="flex gap-2 items-start">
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
                                  <MdDelete size={16} />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => push("")}
                            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            <MdAdd size={16} />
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

                  {/* Email */}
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

                  {/* Location */}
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

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Loading..."
                        : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>

            {/* Contact Information List */}
            <div className="grid grid-cols-1 gap-6 mt-6">
              {contactData.map((contact) => (
                <div
                  key={contact.id}
                  className="bg-gray-50 group relative overflow-hidden rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-4">
                    {/* Contact Numbers */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MdPhone className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Contact Numbers
                        </h4>
                      </div>
                      <div className="space-y-2 ml-2">
                        {contact.contactnumber.map((number, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            <a
                              href={`tel:${number}`}
                              className="text-gray-700 hover:text-red-600 transition-colors"
                            >
                              {number}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MdEmail className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Email Address
                        </h4>
                      </div>
                      <div className="ml-2">
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MdLocationOn className="text-red-600" size={20} />
                        <h4 className="text-lg font-semibold text-gray-800">
                          Location
                        </h4>
                      </div>
                      <div className="ml-2">
                        <p className="text-gray-700 leading-relaxed">
                          {contact.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>

                    <button
                      onClick={() => setEditItem(contact)}
                      className="h-8 w-16 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {contactData.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-gray-400 text-6xl mb-4">📞</div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Contact Information
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  No contact information has been added yet. Add your first
                  contact entry above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
