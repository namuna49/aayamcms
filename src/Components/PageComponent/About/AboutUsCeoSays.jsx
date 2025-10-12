import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
});

export default function AboutUsCeoSays() {
  const { data, loading, error, refetch } = useGetData("aboutusceosays");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const ceoSaysItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!ceoSaysItem) {
        toast.error("No CEO says data found to update!");
        return;
      }

      await patchData(`aboutusceosays/${ceoSaysItem.id}`, values);
      toast.success("Updated successfully!");
      setShowUpdateForm(false);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
    { name: "description", label: "Description", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            About Us - CEO Says
          </h3>
          <p className="text-sm text-gray-600">
            Update the CEO message content including title, subtitle, and
            description.
          </p>
        </div>
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!ceoSaysItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No CEO says data found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial CEO says entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  title: ceoSaysItem?.title || "",
                  subtitle: ceoSaysItem?.subtitle || "",
                  description: ceoSaysItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
                          {field.label} *
                        </label>
                        <Field
                          name={field.name}
                          type={field.type}
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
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
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update"}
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
              // DISPLAY CURRENT DATA
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Title
                      </label>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        {ceoSaysItem.title}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Subtitle
                      </label>
                      <p className="text-red-600 font-medium mt-1">
                        {ceoSaysItem.subtitle}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-gray-700 mt-1 whitespace-pre-line">
                        {ceoSaysItem.description}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update CEO Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
