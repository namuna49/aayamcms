import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  topimageid: Yup.mixed().required("Top image is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function Eligibility() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilityherosection"
  );
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`eligibilityherosection/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
      console.error("Delete error:", err);
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      if (values.topimageid instanceof File) {
        formData.append("topimageid", values.topimageid);
      }

      await patchData(`eligibilityherosection/${editItem.id}`, formData);
      toast.success("Updated successfully!");
      setEditItem(null);
      setPreviewImage(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("topimageid", values.topimageid);

      await post("eligibilityherosection", formData, resetForm);
      toast.success("Created successfully!");
      setPreviewImage(null);
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Enter title",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter description",
      rows: 4,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Eligibility Section
          </h3>
          <p className="text-sm text-gray-600">
            Manage eligibility section with top image, title, and description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                topimageid: editItem ? editItem.topimageid : null,
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, resetForm, setFieldValue, values }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Top Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Top Image *
                    </label>
                    <label
                      htmlFor="topimageid"
                      className="cursor-pointer border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors h-48 flex items-center justify-center rounded-md overflow-hidden bg-gray-50"
                    >
                      {previewImage ? (
                        <div className="relative w-full h-full">
                          <img
                            src={previewImage}
                            alt="preview"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all flex items-center justify-center">
                            <span className="text-white text-sm font-medium opacity-0 hover:opacity-100 transition-opacity">
                              Change Image
                            </span>
                          </div>
                        </div>
                      ) : editItem && editItem.topimageid ? (
                        <div className="relative w-full h-full">
                          <img
                            src={
                              typeof editItem.topimageid === "object"
                                ? editItem.topimageid.url
                                : editItem.topimageid
                            }
                            alt="current"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all flex items-center justify-center">
                            <span className="text-white text-sm font-medium opacity-0 hover:opacity-100 transition-opacity">
                              Change Image
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-gray-400">
                          <BsImages className="text-5xl" />
                          <span className="text-sm">Upload Top Image</span>
                          <span className="text-xs">
                            Click or drag and drop
                          </span>
                        </div>
                      )}
                    </label>
                    <input
                      id="topimageid"
                      name="topimageid"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("topimageid", file);
                          setPreviewImage(URL.createObjectURL(file));
                        }
                      }}
                    />
                    <ErrorMessage
                      name="topimageid"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Form Fields */}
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

                  {/* Buttons */}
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
                          setPreviewImage(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full shadow-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Display Data */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current Eligibility Data ({data.length})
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
                              <div className="flex items-start gap-4">
                                {val.topimageid && (
                                  <img
                                    src={
                                      typeof val.topimageid === "object"
                                        ? val.topimageid.url
                                        : val.topimageid
                                    }
                                    alt={val.title}
                                    className="h-16 w-16 object-cover rounded-lg shadow-sm flex-shrink-0"
                                  />
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="text-lg font-bold text-gray-800 truncate">
                                    {val.title}
                                  </div>
                                  <div className="text-sm text-gray-600 mt-2 line-clamp-3">
                                    {val.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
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
                              onClick={() => {
                                setEditItem(val);
                                if (val.topimageid) {
                                  setPreviewImage(
                                    typeof val.topimageid === "object"
                                      ? val.topimageid.url
                                      : val.topimageid
                                  );
                                }
                              }}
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
                        <BsImages className="text-4xl text-gray-400 mx-auto mb-3" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">
                          No Eligibility Data
                        </h3>
                        <p className="text-gray-500 max-w-md mx-auto">
                          Create your first eligibility section by filling the
                          form above.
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
