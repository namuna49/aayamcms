import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  question: Yup.string().required("Question is required"),
  answer: Yup.string().required("Answer is required"),
});

export default function FrequentlyAsked() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilityrelevantquestions"
  );
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`eligibilityrelevantquestions/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
      console.error("Delete error:", err);
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`eligibilityrelevantquestions/${editItem.id}`, values);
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
      await post("eligibilityrelevantquestions", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    {
      name: "question",
      label: "Question",
      type: "text",
      placeholder: "Enter the question",
    },
    {
      name: "answer",
      label: "Answer",
      type: "textarea",
      placeholder: "Enter the answer",
      rows: 6,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            FAQ Section
          </h3>
          <p className="text-sm text-gray-600">
            Manage frequently asked questions and their answers.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                question: editItem ? editItem.question : "",
                answer: editItem ? editItem.answer : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, resetForm }) => (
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
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 disabled:hover:bg-gray-400 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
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
                        className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full shadow-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current FAQs ({data.length})
                    </h4>
                    <div className="grid grid-cols-2 gap-5">
                      {data.map((val) => (
                        <div
                          key={val.id}
                          className="bg-gray-50 group relative overflow-hidden 
                            w-full rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div className="w-full">
                                <div className="text-lg font-bold text-gray-800 mb-2">
                                  Q: {val.question}
                                </div>
                                <div className="text-sm text-gray-600">
                                  <strong>A:</strong> {val.answer}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <button
                              onClick={() => handleDelete(val.id)}
                              disabled={deleting}
                              className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-red-50 disabled:opacity-50 transition-colors"
                              title="Delete"
                            >
                              <MdDelete size={16} />
                            </button>

                            <button
                              onClick={() => setEditItem(val)}
                              className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium text-sm rounded-md shadow-sm border border-gray-300 hover:bg-blue-50 transition-colors"
                              title="Edit"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {data.length === 0 && (
                      <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                        <div className="text-4xl text-gray-400 mb-3">❓</div>
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">
                          No FAQs Found
                        </h3>
                        <p className="text-gray-500 max-w-md mx-auto">
                          Create your first FAQ by filling the form above.
                        </p>
                      </div>
                    )}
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
