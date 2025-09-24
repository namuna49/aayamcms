import React from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  count: Yup.number()
    .required("Count is required")
    .min(0, "Count cannot be negative")
    .max(1000000, "Count is too large")
    .integer("Count must be a whole number")
    .typeError("Count must be a valid number"),
  label: Yup.string()
    .required("Label is required")
    .min(2, "Label must be at least 2 characters")
    .max(100, "Label must not exceed 100 characters")
    .trim(),
});

export default function Label() {
  const { loading, error, data } = useGetData(`milestonesection`);
  const { patchData, loading: patchLoading } = usePatchData();
  const { postData, loading: postLoading } = usePostData();

  if (loading) return <p className="p-6 text-center">Loading...</p>;
  if (error)
    return <p className="p-6 text-center text-red-600">Error loading labels</p>;

  const initialValues = {
    count: data?.[0]?.count || "",
    label: data?.[0]?.label || "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (data && data.length > 0) {
        const itemId = data[0].id;
        await patchData(`milestonesection/${itemId}`, values);
        toast.success("Label updated successfully!");
      } else {
        await postData(`milestonesection`, values);
        toast.success("Label created successfully!");
      }
      resetForm();
    } catch (err) {
      console.error("Error saving label:", err);
      toast.error("Failed to save label. Please try again");
    }
  };

  return (
    <div className="w-full mt-10">
      <div className="flex justify-between w-11/12 mx-auto gap-10">
        <div>
          <h3 className="text-xl font-semibold border-b-2 w-fit border-red-600 mb-2">
            Milestone Labels
          </h3>
          <p className="text-sm text-gray-600">
            Enter a label and count for milestones (e.g., Students, Courses,
            Awards).
          </p>
        </div>

        <div className="w-2/3">
          <div className="w-full flex flex-col gap-8 bg-white rounded-xl shadow-xl p-6">
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Count *
                    </label>
                    <Field
                      name="count"
                      type="number"
                      placeholder="Enter count"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="count"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Label */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Label *
                    </label>
                    <Field
                      name="label"
                      type="text"
                      placeholder="Enter label name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="label"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      disabled={patchLoading || postLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {patchLoading || postLoading ? "Saving..." : "Save Label"}
                    </button>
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
