import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdLocationOn, MdLink } from "react-icons/md";

const schema = Yup.object().shape({
  mapurl: Yup.string()
    .url("Must be a valid URL")
    .required("Map URL is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function ContactInfo() {
  const { data, loading, error, refetch } = useGetData("contactinfo");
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

      await patchData(`contactinfo/${contactItem.id}`, values);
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
            Contact Information
          </h3>
          <p className="text-sm text-gray-600">
            Update contact information including map URLs, titles, and
            descriptions.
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
                  mapurl: contactItem?.mapurl || "",
                  title: contactItem?.title || "",
                  description: contactItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Map URL *
                      </label>
                      <Field
                        name="mapurl"
                        type="url"
                        placeholder="https://maps.google.com/..."
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="mapurl"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Title *
                      </label>
                      <Field
                        name="title"
                        type="text"
                        placeholder="Enter location title"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <Field
                        as="textarea"
                        name="description"
                        rows="4"
                        placeholder="Enter location description or address"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Buttons */}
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
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="lg:w-1/2">
                      <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden border">
                        {contactItem.mapurl ? (
                          <iframe
                            src={contactItem.mapurl}
                            className="w-full h-full"
                            title={contactItem.title}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <MdLocationOn size={48} />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="lg:w-1/2 flex flex-col justify-between">
                      <div>
                        <div className="mb-4">
                          <label className="text-sm font-medium text-gray-500">
                            Title
                          </label>
                          <h4 className="text-xl font-bold text-gray-800 mt-1">
                            {contactItem.title}
                          </h4>
                        </div>

                        <div className="mb-4">
                          <label className="text-sm font-medium text-gray-500">
                            Description
                          </label>
                          <p className="text-gray-600 mt-1 leading-relaxed">
                            {contactItem.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <MdLink size={16} />
                        <a
                          href={contactItem.mapurl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline truncate"
                        >
                          {contactItem.mapurl}
                        </a>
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
