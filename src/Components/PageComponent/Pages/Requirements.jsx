import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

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
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`eligibilityherotext/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`eligibilityherotext/${editItem.id}`, values);
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("eligibilityherotext", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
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
            Manage section with top text, description, options, and message.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                toptext: editItem ? editItem.toptext : "",
                description: editItem ? editItem.description : "",
                options: editItem?.options?.length ? editItem.options : [""],
                message: editItem ? editItem.message : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ values, handleSubmit, resetForm }) => (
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

                  {/* Options Field */}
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
                                  <MdDelete size={16} />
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
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Creating..."
                        : "Create"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current Requirements
                    </h4>
                    <div className="grid grid-cols-2 gap-5">
                      {data.map((val) => (
                        <div
                          key={val.id}
                          className="bg-gray-100 group relative overflow-clip 
                            w-full rounded-lg shadow-md p-6 border border-gray-200"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="text-lg font-bold text-gray-800">
                                  {val.toptext}
                                </div>
                                <div className="text-sm text-red-600 font-medium mt-1">
                                  {val.description}
                                </div>
                                <div className="text-sm text-gray-700 mt-2">
                                  {val.message}
                                </div>
                                {val.options && val.options.length > 0 && (
                                  <div className="mt-2">
                                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-1">
                                      {val.options.map((option, idx) => (
                                        <li key={idx}>{option}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-3 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button
                              onClick={() => handleDelete(val.id)}
                              disabled={deleting}
                              className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                              <MdDelete />
                            </button>

                            <button
                              onClick={() => setEditItem(val)}
                              className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium text-sm rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
