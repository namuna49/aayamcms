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
  key: Yup.string().required("Key is required"),
  value: Yup.string().required("Value is required"),
});

export default function Benefits() {
  const { data, loading, error, refetch } = useGetData("benefits");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const benefitsData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`benefits/${id}`);
      toast.success("Benefit deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`benefits/${editItem.id}`, values);
      toast.success("Benefit updated successfully!");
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
      await post("benefits", values, resetForm);
      toast.success("Benefit created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    {
      name: "Benefit",
      label: "Bbenefit ",
      type: "text",
      placeholder: "Enter benefit ",
    },
    {
      name: "Description",
      label: "Benefit Description",
      type: "textarea",
      placeholder: "Enter benefit description",
      rows: 4,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Benefits Section
          </h3>
          <p className="text-sm text-gray-600">
            Manage the benefits section. Add key-value pairs for benefits.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                key: editItem ? editItem.key : "",
                value: editItem ? editItem.value : "",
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
                      Current Benefits
                    </h4>
                    <div className="grid grid-cols-2 gap-5">
                      {benefitsData.map((val) => (
                        <div
                          key={val.id}
                          className="bg-gray-100 group relative overflow-clip 
                            w-full rounded-lg shadow-md p-6 border border-gray-200"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="text-lg font-bold text-gray-800">
                                  {val.key}
                                </div>
                                <div className="text-sm text-gray-700 mt-2 line-clamp-3">
                                  {val.value}
                                </div>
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

                    {benefitsData.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No benefits added yet. Create your first benefit above.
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
