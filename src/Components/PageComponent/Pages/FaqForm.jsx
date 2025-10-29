import React from "react";
import { useNavigate } from "react-router-dom";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  question: Yup.string().required("Question is required"),
  answer: Yup.string().required("Answer is required"),
});

export default function FaqForm({ editItem, onSuccess, onCancel }) {
  const navigate = useNavigate();
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();

  const handleUpdate = async (values, { resetForm }) => {
    try {
      console.log("Updating FAQ:", values);
      const result = await patchData(
        `eligibilityrelevantquestions/${editItem.id}`,
        values
      );
      console.log("Update success:", result);
      toast.success("Updated successfully!");
      resetForm();
      onSuccess();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed! Check console for details.");
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      console.log("Creating FAQ:", values);
      const result = await post("eligibilityrelevantquestions", values);
      console.log("Create success:", result);
      toast.success("Created successfully!");
      resetForm();
      onSuccess();
    } catch (err) {
      console.error("Create error:", err);
      toast.error("Create failed! Check console for details.");
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
        {editItem ? "Edit FAQ" : "Add New FAQ"}
      </h3>
      <Formik
        enableReinitialize
        initialValues={{
          question: editItem?.question || "",
          answer: editItem?.answer || "",
        }}
        validationSchema={schema}
        onSubmit={editItem ? handleUpdate : handleCreate}
      >
        {({ handleSubmit, resetForm, values }) => (
          <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Question *
              </label>
              <Field
                name="question"
                type="text"
                placeholder="Enter the question"
                className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              />
              <ErrorMessage
                name="question"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Answer *
              </label>
              <Field
                as="textarea"
                name="answer"
                placeholder="Enter the answer"
                rows={6}
                className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
              />
              <ErrorMessage
                name="answer"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={postLoading || patchLoading}
                className="bg-red-600 hover:bg-red-700 disabled:hover:bg-gray-400 transition-colors text-white text-sm font-semibold py-2.5 px-8 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
              >
                {editItem
                  ? patchLoading
                    ? "Updating..."
                    : "Update FAQ"
                  : postLoading
                  ? "Creating..."
                  : "Create FAQ"}
              </button>

              <button
                type="button"
                onClick={onCancel}
                className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-lg shadow-sm"
              >
                Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
