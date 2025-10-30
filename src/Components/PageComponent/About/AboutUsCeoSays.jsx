import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must not exceed 100 characters"),
  subtitle: Yup.string()
    .required("Subtitle is required")
    .min(2, "Subtitle must be at least 2 characters")
    .max(200, "Subtitle must not exceed 200 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
});

export default function AboutUsCeoSays() {
  const { data, loading, error, refetch } = useGetData("aboutusceosays");
  const { patchData, load: patchLoading } = usePatchData();
  const { postData, load: postLoading } = usePostData();
  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const ceoItem = data && data.length > 0 ? data[0] : null;

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (ceoItem) {
        await patchData(`aboutusceosays/${ceoItem.id}`, values);
        toast.success("Updated successfully!");
      } else {
        await postData("aboutusceosays", values);
        toast.success("Created successfully!");
      }
      setShowForm(false);
      refetch();
      resetForm();
    } catch (err) {
      console.error("Operation error:", err);
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left panel (25%) */}
        <div className="w-full lg:w-[25%] flex flex-col gap-4">
          <h3 className="text-base font-semibold underline mb-2">
            About Us - CEO Says
          </h3>
          <p className="text-sm text-gray-600">
            Update the CEO message content including title, subtitle, and
            description.
          </p>
        </div>

        {/* Right panel (75%) */}
        <div className="w-full lg:w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {/* Display CEO data */}
            {ceoItem && !showForm && (
              <>
                <h4 className="text-lg font-semibold text-gray-800">
                  {ceoItem.title}
                </h4>
                <p className="text-gray-700 whitespace-pre-line">
                  {ceoItem.description}
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full self-start"
                >
                  Update CEO Message
                </button>

                {!ceoItem && !showForm && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full self-start"
                  >
                    Create CEO Message
                  </button>
                )}
              </>
            )}

            {/* Form for create/update */}
            {showForm && (
              <Formik
                enableReinitialize
                initialValues={{
                  title: ceoItem?.title || "",
                  subtitle: ceoItem?.subtitle || "",
                  description: ceoItem?.description || "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ handleSubmit }) => (
                  <Form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />

                    <Field
                      name="subtitle"
                      type="text"
                      placeholder="Subtitle"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    />
                    <ErrorMessage
                      name="subtitle"
                      component="div"
                      className="text-red-500 text-sm"
                    />

                    <Field
                      as="textarea"
                      name="description"
                      placeholder="Description"
                      rows={3}
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />

                    {/* Form buttons */}
                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={patchLoading || postLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading || postLoading
                          ? "Saving..."
                          : ceoItem
                          ? "Update"
                          : "Create"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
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
