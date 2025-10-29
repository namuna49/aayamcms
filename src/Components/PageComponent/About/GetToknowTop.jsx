import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
});

export default function GetToKnowTop() {
  const { data, loading, error, refetch } = useGetData("aboutgroupsgettoknow");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();

  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const existingItem = data?.[0] || null;
  const isUpdate = Boolean(existingItem);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (isUpdate) {
        const hasChanges =
          values.title !== existingItem.title ||
          values.subtitle !== existingItem.subtitle ||
          values.description !== existingItem.description;

        if (!hasChanges) {
          toast.error("No changes detected!");
          return;
        }

        const result = await patch(
          "aboutgroupsgettoknow",
          existingItem.id,
          values
        );
        if (result) toast.success("Updated successfully!");
        else throw new Error("Update failed");
      } else {
        const result = await post("aboutgroupsgettoknow", values);
        if (result) toast.success("Created successfully!");
        else throw new Error("Creation failed");
      }

      setShowForm(false);
      resetForm();
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed!");
      console.error("Error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="md:w-1/4">
          <h3 className="text-base font-semibold underline mb-2">
            Get To Know Top Section
          </h3>
          <p className="text-sm text-gray-600">
            {isUpdate
              ? "Update the existing 'Get To Know' top section content."
              : "Create the first 'Get To Know' top section entry."}
          </p>
        </div>

        <div className="md:w-3/4">
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!showForm ? (
              <>
                {existingItem ? (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Subtitle
                          </label>
                          <p className="text-red-600 font-medium mt-1">
                            {existingItem.subtitle}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Title
                          </label>
                          <p className="text-lg font-bold text-gray-800 mt-1">
                            {existingItem.title}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Description
                          </label>
                          <p
                            className="text-gray-700 mt-1 overflow-hidden text-ellipsis line-clamp-2"
                            title={existingItem.description}
                          >
                            {existingItem.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setShowForm(true)}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Update Section
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No data found.</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Click "Create Section" to add a new entry.
                    </p>
                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() => setShowForm(true)}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Create Section
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: existingItem?.title || "",
                  subtitle: existingItem?.subtitle || "",
                  description: existingItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ handleSubmit, isSubmitting, dirty, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field) => (
                      <div key={field.name} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
                          {field.label} *
                        </label>
                        {field.type === "textarea" ? (
                          <Field
                            name={field.name}
                            as="textarea"
                            rows={4}
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-none resize-vertical focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                        ) : (
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                        )}
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={
                          postLoading ||
                          patchLoading ||
                          isSubmitting ||
                          (!dirty && isUpdate)
                        }
                        className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {postLoading || patchLoading || isSubmitting
                          ? isUpdate
                            ? "Updating..."
                            : "Creating..."
                          : isUpdate
                          ? "Save Changes"
                          : "Create"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full"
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
