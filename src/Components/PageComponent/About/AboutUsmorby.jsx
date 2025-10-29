import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function AboutUsMorby() {
  const { data, loading, error, refetch } = useGetData("aboutusmorby");
  const { postData, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();

  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const morbyItem = data && data.length > 0 ? data[0] : null;

  const handleSubmit = async (values) => {
    try {
      if (morbyItem) {
        // Updated to match API format: /aboutusmorby/{id}
        await patchData(`aboutusmorby/${morbyItem.id}`, values);
        toast.success("Updated successfully!");
      } else {
        await postData("aboutusmorby", values);
        toast.success("Created successfully!");
      }
      setShowForm(false);
      refetch();
    } catch (err) {
      toast.error("Operation failed!");
      console.error("Error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            About Us Morby Section
          </h3>
          <p className="text-sm text-gray-600">
            Create or update the title and description for the About Us Morby
            section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!morbyItem && !showForm ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No Morby section data found.</p>
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-4 bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Create Morby Section
                </button>
              </div>
            ) : showForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  title: morbyItem?.title || "",
                  description: morbyItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
                          {field.label} *
                        </label>
                        {field.type === "textarea" ? (
                          <Field
                            as="textarea"
                            name={field.name}
                            rows="6"
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                          />
                        ) : (
                          <Field
                            name={field.name}
                            type={field.type}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                          />
                        )}
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={postLoading || patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {postLoading || patchLoading
                          ? "Saving..."
                          : morbyItem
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
            ) : (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Title
                      </label>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        {morbyItem.title}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-gray-700 mt-1 whitespace-pre-line">
                        {morbyItem.description}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Morby Section
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
