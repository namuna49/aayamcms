import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  toptext: Yup.string().required("Top text is required"),
  description: Yup.string().required("Description is required"),
  options: Yup.array()
    .of(Yup.string().required("Option cannot be empty"))
    .min(1, "At least one option is required"),
  message: Yup.string().required("Message is required"),
});

export default function Requirements() {
  const { data, loading, error, refetch } = useGetData("eligibilityherotext");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const requirementsItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!requirementsItem) {
        toast.error("No requirements data found to update!");
        return;
      }

      await patchData(`eligibilityherotext/${requirementsItem.id}`, values);
      toast.success("Requirements updated successfully!");
      setShowUpdateForm(false);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const formFields = [
    {
      name: "toptext",
      label: "Top Text",
      type: "text",
      placeholder: "Enter top text",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter description",
      rows: 4,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Enter message",
      rows: 4,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Requirements Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the requirements section with top text, description, options,
            and message.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!requirementsItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No requirements data found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial requirements entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  toptext: requirementsItem?.toptext || "",
                  description: requirementsItem?.description || "",
                  options: requirementsItem?.options?.length
                    ? requirementsItem.options
                    : [""],
                  message: requirementsItem?.message || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, handleSubmit }) => (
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
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                          />
                        ) : (
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                          />
                        )}
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Options *
                      </label>
                      <FieldArray name="options">
                        {({ push, remove }) => (
                          <div className="flex flex-col gap-3">
                            {values.options.map((option, index) => (
                              <div
                                key={index}
                                className="flex gap-2 items-center"
                              >
                                <Field
                                  name={`options[${index}]`}
                                  type="text"
                                  placeholder={`Option ${index + 1}`}
                                  className="border border-gray-300 px-4 py-2 rounded-md outline-0 flex-1"
                                />
                                {values.options.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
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
                              className="w-32 text-blue-600 font-semibold text-sm py-2 border border-blue-600 rounded-md hover:bg-blue-50 transition"
                            >
                              + Add Option
                            </button>
                            <ErrorMessage
                              name="options"
                              component="div"
                              className="text-red-500 text-sm"
                            />
                          </div>
                        )}
                      </FieldArray>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Requirements"}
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
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Top Text
                      </label>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        {requirementsItem.toptext}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-red-600 font-medium mt-1">
                        {requirementsItem.description}
                      </p>
                    </div>

                    {requirementsItem.options &&
                      requirementsItem.options.length > 0 && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Options
                          </label>
                          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1 ml-4">
                            {requirementsItem.options.map((option, idx) => (
                              <li key={idx} className="text-gray-700">
                                {option}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Message
                      </label>
                      <p className="text-gray-700 mt-1 whitespace-pre-line">
                        {requirementsItem.message}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Requirements
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
