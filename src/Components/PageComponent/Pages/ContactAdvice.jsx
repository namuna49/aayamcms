import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function ContactAdvice() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilitycontactforadvice"
  );
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactAdviceItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!contactAdviceItem) {
        toast.error("No contact advice found to update!");
        return;
      }

      await patchData(
        `eligibilitycontactforadvice/${contactAdviceItem.id}`,
        values
      );
      toast.success("Contact advice updated successfully!");
      setShowUpdateForm(false);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const formFields = [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Enter advice title",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter advice description",
      rows: 6,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Advice
          </h3>
          <p className="text-sm text-gray-600">
            Update contact advice with title and description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!contactAdviceItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No contact advice found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial contact advice entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  title: contactAdviceItem?.title || "",
                  description: contactAdviceItem?.description || "",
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
                        {field.type === "textarea" ? (
                          <Field
                            as="textarea"
                            name={field.name}
                            placeholder={field.placeholder}
                            rows={field.rows}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                        ) : (
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                        )}
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    ))}

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 disabled:hover:bg-gray-400 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
                      >
                        {patchLoading ? "Updating..." : "Update Contact Advice"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowUpdateForm(false)}
                        className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full shadow-sm"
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
                    {/* Title */}
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Title
                      </label>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        {contactAdviceItem.title}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-gray-700 mt-1 whitespace-pre-line leading-relaxed">
                        {contactAdviceItem.description}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Contact Advice
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
