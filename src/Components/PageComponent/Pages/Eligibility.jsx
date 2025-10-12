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
      const payload = {
        title: values.title,
        description: values.description,
        topimageid: values.topimageid,
      };

      await patchData(`eligibilityherosection/${editItem.id}`, payload);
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
      const payload = {
        title: values.title,
        description: values.description,
        topimageid: values.topimageid,
      };

      await post("eligibilityherosection", payload, resetForm);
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
                      type="text"
                      placeholder="Enter image URL"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      onChange={(e) => {
                        setFieldValue("topimageid", e.target.value);
                        setPreviewImage(e.target.value);
                      }}
                      value={values.topimageid || ""}
                    />
                    <ErrorMessage
                      name="topimageid"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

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

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md transition-all disabled:opacity-50"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Saving..."
                        : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          setPreviewImage(null);
                          toast("Edit cancelled");
                        }}
                        className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-md transition-all"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>

            {/* ✅ Data Display Section */}
            <div className="mt-8 flex flex-col gap-4">
              {data && data.length > 0 ? (
                data.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-md border border-gray-200"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          typeof item.topimageid === "object"
                            ? item.topimageid.url
                            : item.topimageid
                        }
                        alt="top"
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditItem(item)}
                        className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-md"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={deleting}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                      >
                        <MdDelete size={18} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No records found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
