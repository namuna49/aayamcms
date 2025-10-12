import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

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
  const { data, loading, error, refetch } = useGetData("aboutsection");
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleUpdate = async (values) => {
    try {
      if (!editItem) {
        toast.error("No item selected for editing!");
        return;
      }

      await patchData(`aboutsection/${editItem.id}`, values);
      toast.success("Updated successfully!");
      setEditItem(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  const aboutItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Approved Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the title, subtitle, and description for the approved
            section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!aboutItem && !editItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No approved section found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: editItem?.title || aboutItem?.title || "",
                  subtitle: editItem?.subtitle || aboutItem?.subtitle || "",
                  description:
                    editItem?.description || aboutItem?.description || "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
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

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading
                          ? "Updating..."
                          : "Update Approved Section"}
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
