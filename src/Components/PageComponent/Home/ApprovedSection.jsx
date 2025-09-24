import React, { useRef } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";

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

export default function ApprovedSection() {
  const editor = useRef(null);
  const { loading, error, data } = useGetData(`aboutsection`);
  const { patchData, loading: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error....</p>;

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  return (
    <div className="w-full mt-10">
      <div className="flex justify-between w-11/12 mx-auto gap-10">
        <div>
          <h3 className="text-xl font-semibold border-b-2 w-fit border-red-600 mb-2">
            Approved Section
          </h3>
          <p className="text-sm text-gray-600">
            Enter the title, subtitle, and description for the approved section.
          </p>
        </div>

        <div className="w-2/3">
          <div className="w-full flex flex-col gap-12 bg-white rounded-xl shadow-xl p-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: data?.[0]?.title || "",
                subtitle: data?.[0]?.subtitle || "",
                description: data?.[0]?.description || "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values) => {
                try {
                  const formData = new FormData();
                  formData.append("title", values.title);
                  formData.append("subtitle", values.subtitle);
                  formData.append("description", values.description);

                  const itemId = data?.[0]?.id;

                  if (!itemId) {
                    toast.error("No item found to update");
                    return;
                  }

                  await patchData(`aboutsection/${itemId}`, formData);

                  toast.success("Approved Section updated successfully");
                } catch (err) {
                  toast.error("Something went wrong. Please try again.");
                  console.error(err);
                }
              }}
            >
              {({ handleSubmit, setFieldValue, values }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm capitalize font-medium text-gray-700">
                        {field.label} *
                      </label>
                      <Field
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.label}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name={field.name}
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onBlur={(newContent) =>
                        setFieldValue("description", newContent)
                      }
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {patchLoading ? "Updating..." : "Submit"}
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
