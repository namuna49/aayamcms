import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdCloudUpload } from "react-icons/md";

const schema = Yup.object().shape({
  subtitle: Yup.string().required("Subtitle is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  image: Yup.mixed()
    .test("fileSize", "File too large", (value) => {
      if (!value) return true;
      return value.size <= 10 * 1024 * 1024;
    })
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return true;
      return [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ].includes(value.type);
    }),
});

export default function TakeActionNow() {
  const { data, loading, error, refetch } = useGetData("takeactionnow");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const actionData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`takeactionnow/${id}`);
      toast.success("Action item deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleImageChange = (event, setFieldValue) => {
    const file = event.currentTarget.files[0];
    if (file) {
      setFieldValue("image", file);

      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e, setFieldValue) => {
    e.preventDefault();
    setDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith("image/")) {
        setFieldValue("image", file);

        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewImage(e.target.result);
        };
        reader.readAsDataURL(file);
      } else {
        toast.error("Please drop an image file");
      }
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    const formData = new FormData();
    formData.append("subtitle", values.subtitle);
    formData.append("title", values.title);
    formData.append("description", values.description);
    if (values.image) {
      formData.append("image", values.image);
    }

    try {
      if (editItem) {
        await patch("takeactionnow", editItem.id, formData);
        setEditItem(null);
        toast.success("Action item updated successfully!");
      } else {
        await post("takeactionnow", formData);
        toast.success("Action item created successfully!");
      }
      setPreviewImage(null);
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
            Take Action Now
          </h3>
          <p className="text-sm text-gray-600">
            Manage call-to-action sections with images, subtitles, titles, and
            descriptions.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                subtitle: editItem ? editItem.subtitle : "",
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
                image: null,
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Subtitle */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Subtitle *
                    </label>
                    <Field
                      name="subtitle"
                      type="text"
                      placeholder="Enter subtitle (e.g., 'Get Started', 'Join Now')"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="subtitle"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Title */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Title *
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Enter main title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Enter compelling description to encourage action"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Action Image
                    </label>

                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer
                        ${
                          dragOver
                            ? "border-blue-400 bg-blue-50"
                            : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                        }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, setFieldValue)}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageChange(e, setFieldValue)}
                        className="hidden"
                        id="action-image-upload"
                      />
                      <label
                        htmlFor="action-image-upload"
                        className="cursor-pointer flex flex-col items-center justify-center"
                      >
                        {previewImage ? (
                          <div className="mb-4">
                            <img
                              src={previewImage}
                              alt="Preview"
                              className="w-32 h-32 object-cover rounded-lg mx-auto border"
                            />
                            <p className="text-sm text-green-600 mt-2">
                              Image selected ✓
                            </p>
                          </div>
                        ) : editItem && editItem.imageid?.url ? (
                          <div className="mb-4">
                            <img
                              src={editItem.imageid.url}
                              alt="Current"
                              className="w-32 h-32 object-cover rounded-lg mx-auto border"
                            />
                            <p className="text-sm text-gray-600 mt-2">
                              Current image
                            </p>
                          </div>
                        ) : (
                          <>
                            <MdCloudUpload className="text-4xl text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600 mb-1">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                              PNG, JPG, JPEG, GIF up to 10MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>

                    <ErrorMessage
                      name="image"
                      component="div"
                      className="text-red-500 text-sm mt-2"
                    />
                  </div>

                  {/* Buttons */}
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
                        onClick={() => {
                          setEditItem(null);
                          setPreviewImage(null);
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

            {/* Action Items List */}
            <div className="grid grid-cols-1 gap-6 mt-6">
              {actionData.map((action) => (
                <div
                  key={action.id}
                  className="bg-white group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Image Section */}
                    <div className="lg:w-2/5">
                      <div className="aspect-video lg:aspect-square lg:h-full w-full overflow-hidden bg-gray-100">
                        {action.imageid?.url ? (
                          <img
                            src={action.imageid.url}
                            alt={action.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                            <MdCloudUpload size={48} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:w-3/5 p-6 flex flex-col justify-between">
                      <div>
                        {/* Subtitle */}
                        {action.subtitle && (
                          <p className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">
                            {action.subtitle}
                          </p>
                        )}

                        {/* Title */}
                        <h4 className="text-2xl font-bold text-gray-800 mb-3">
                          {action.title}
                        </h4>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed">
                          {action.description}
                        </p>
                      </div>

                      {/* Call to Action Button */}
                      <div className="mt-4">
                        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors">
                          Take Action Now
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(action.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded-full shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>

                    <button
                      onClick={() => {
                        setEditItem(action);
                        if (action.imageid?.url) {
                          setPreviewImage(action.imageid.url);
                        }
                      }}
                      className="h-8 w-8 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded-full shadow transition-colors"
                    >
                      <MdCloudUpload size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {actionData.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-gray-400 text-6xl mb-4">🚀</div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Action Items Found
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  No action items have been created yet. Create your first
                  call-to-action above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
