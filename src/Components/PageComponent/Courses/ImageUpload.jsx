import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdCloudUpload, MdImage, MdLink } from "react-icons/md";

const schema = Yup.object().shape({
  images: Yup.string()
    .url("Must be a valid URL")
    .required("Image URL is required"),
});

export default function ImageUpload() {
  const { data, loading, error, refetch } = useGetData("fileupload");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const imageData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`fileupload/${id}`);
      toast.success("Image deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editItem) {
        await patch("fileupload", editItem.id, values);
        setEditItem(null);
        toast.success("Image updated successfully!");
      } else {
        await post("fileupload", values);
        toast.success("Image created successfully!");
      }
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Image URL Management
          </h3>
          <p className="text-sm text-gray-600">
            Manage images by storing their URLs. Paste image URLs from external
            sources.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                images: editItem ? editItem.images : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image URL Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Image URL *
                    </label>
                    <div className="relative">
                      <Field
                        name="images"
                        type="url"
                        placeholder="https://example.com/image.jpg"
                        className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full"
                      />
                      <MdLink
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                      />
                    </div>
                    <ErrorMessage
                      name="images"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Image Preview */}
                  {editItem?.images && (
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Current Image Preview
                      </label>
                      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                        <img
                          src={editItem.images}
                          alt="Preview"
                          className="max-w-full max-h-64 object-contain mx-auto rounded"
                          onError={(e) => {
                            e.target.src =
                              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239ca3af'%3E%3Cpath d='M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zm-4.44-6.19l-2.35 3.02-1.56-1.88a.5.5 0 0 0-.78.01l-1.74 2.23a.5.5 0 0 0 .39.81h8.98a.5.5 0 0 0 .4-.8l-2.55-3.39a.5.5 0 0 0-.79 0z'/%3E%3C/svg%3E";
                          }}
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Loading..."
                        : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {imageData.map((image) => (
                <div
                  key={image.id}
                  className="bg-white group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                >
                  <div className="aspect-video w-full overflow-hidden bg-gray-100">
                    <img
                      src={image.images}
                      alt="Uploaded image"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239ca3af'%3E%3Cpath d='M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zm-4.44-6.19l-2.35 3.02-1.56-1.88a.5.5 0 0 0-.78.01l-1.74 2.23a.5.5 0 0 0 .39.81h8.98a.5.5 0 0 0 .4-.8l-2.55-3.39a.5.5 0 0 0-.79 0z'/%3E%3C/svg%3E";
                      }}
                    />
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MdLink className="text-red-600" size={16} />
                      <span className="text-xs font-medium text-gray-500">
                        Image URL
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 truncate font-mono bg-gray-50 p-2 rounded border">
                      {image.images}
                    </p>
                    <div className="mt-2 text-xs text-gray-500">
                      ID: {image.id}
                    </div>
                  </div>

                  <div className="flex gap-2 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>
                    <button
                      onClick={() => setEditItem(image)}
                      className="h-8 w-16 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {imageData.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <MdImage className="text-6xl text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Images Added
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  No image URLs have been added yet. Add your first image URL
                  above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
