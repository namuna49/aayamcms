"use client";

import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

// ✅ Validation Schema
const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must not exceed 100 characters"),
  subtitle: Yup.string()
    .required("Subtitle is required")
    .min(2, "Subtitle must at least 2 characters")
    .max(200, "Subtitle must not exceed 200 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
});

// ✅ Truncated Description Component
function TruncatedDescription({ htmlContent }) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className="mt-1">
      <div
        className={`text-gray-700 prose max-w-none transition-all duration-300 ${
          expanded ? "" : "line-clamp-2 overflow-hidden"
        }`}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-red-600 text-sm font-medium mt-2 focus:outline-none"
      >
        {expanded ? "Show Less" : "Show More"}
      </button>
    </div>
  );
}

export default function ApprovedSection() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("aboutsection");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const aboutItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values, { resetForm }) => {
    if (!aboutItem) {
      toast.error("No Approved Section found to update!");
      return;
    }

    const payload = {
      title: values.title,
      subtitle: values.subtitle,
      description: values.description,
    };

    try {
      await patchData(`aboutsection/${aboutItem.id}`, payload);
      toast.success("Approved Section updated successfully!");
      setShowUpdateForm(false);
      refetch();
      resetForm();
    } catch (err) {
      console.error("Update failed:", err);
      toast.error("Failed to update Approved Section!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info Panel */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Approved Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the title, subtitle, and description for the approved
            section.
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!aboutItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No Approved Section found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial entry.
                </p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: aboutItem?.title || "",
                  subtitle: aboutItem?.subtitle || "",
                  description: aboutItem?.description || "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue, handleSubmit, resetForm }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Conditionally render based on showUpdateForm */}
                    {!showUpdateForm ? (
                      <>
                        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium text-gray-500">
                                Title
                              </label>
                              <p className="text-lg font-bold text-gray-800 mt-1">
                                {aboutItem.title}
                              </p>
                            </div>

                            <div>
                              <label className="text-sm font-medium text-gray-500">
                                Subtitle
                              </label>
                              <p className="text-red-600 font-medium mt-1">
                                {aboutItem.subtitle}
                              </p>
                            </div>

                            <div>
                              <label className="text-sm font-medium text-gray-500">
                                Description
                              </label>
                              <TruncatedDescription
                                htmlContent={aboutItem.description}
                              />
                            </div>
                          </div>
                        </div>

                        {/* ✅ Button same size & style as HeroSection */}
                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setShowUpdateForm(true)}
                            className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                          >
                            Update Approved Section
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Title Field */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Title *
                          </label>
                          <Field
                            name="title"
                            type="text"
                            placeholder="Enter title"
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                          <ErrorMessage
                            name="title"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        {/* Subtitle Field */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Subtitle *
                          </label>
                          <Field
                            name="subtitle"
                            type="text"
                            placeholder="Enter subtitle"
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                          <ErrorMessage
                            name="subtitle"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        {/* Description Field */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Description *
                          </label>
                          <JoditEditor
                            ref={editor}
                            value={values.description}
                            onBlur={(newContent) =>
                              setFieldValue("description", newContent)
                            }
                          />
                          <ErrorMessage
                            name="description"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        {/* ✅ Action Buttons same as HeroSection */}
                        <div className="flex gap-3 pt-2">
                          <button
                            type="submit"
                            disabled={patchLoading}
                            className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                          >
                            {patchLoading ? "Saving..." : "Save Changes"}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowUpdateForm(false);
                              resetForm();
                            }}
                            className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    )}
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
