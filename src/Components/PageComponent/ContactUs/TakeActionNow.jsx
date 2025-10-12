import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdCloudUpload, MdEdit } from "react-icons/md";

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
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const actionItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!actionItem) {
        toast.error("No action item found to update!");
        return;
      }

      const formData = new FormData();
      formData.append("subtitle", values.subtitle);
      formData.append("title", values.title);
      formData.append("description", values.description);
      if (values.image) {
        formData.append("image", values.image);
      }

      await patchData(`takeactionnow/${actionItem.id}`, formData);
      toast.success("Action item updated successfully!");
      setShowUpdateForm(false);
      setPreviewImage(null);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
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

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Take Action Now
          </h3>
          <p className="text-sm text-gray-600">
            Update the call-to-action section with subtitle, title, description,
            and image.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!actionItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No action section found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial action section entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  subtitle: actionItem?.subtitle || "",
                  title: actionItem?.title || "",
                  description: actionItem?.description || "",
                  image: null,
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
                                New image selected ✓
                              </p>
                            </div>
                          ) : actionItem?.imageid?.url ? (
                            <div className="mb-4">
                              <img
                                src={actionItem.imageid.url}
                                alt="Current"
                                className="w-32 h-32 object-cover rounded-lg mx-auto border"
                              />
                              <p className="text-sm text-gray-600 mt-2">
                                Current image - click to change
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

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Action Section"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowUpdateForm(false);
                          setPreviewImage(null);
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            ) : (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-2/5">
                      <div className="aspect-video lg:aspect-square lg:h-full w-full overflow-hidden bg-gray-100">
                        {actionItem.imageid?.url ? (
                          <img
                            src={actionItem.imageid.url}
                            alt={actionItem.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                            <MdEdit size={48} />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="lg:w-3/5 p-6 flex flex-col justify-between">
                      <div>
                        {actionItem.subtitle && (
                          <div className="mb-2">
                            <label className="text-sm font-medium text-gray-500">
                              Subtitle
                            </label>
                            <p className="text-sm font-semibold text-red-600 uppercase tracking-wide mt-1">
                              {actionItem.subtitle}
                            </p>
                          </div>
                        )}

                        <div className="mb-3">
                          <label className="text-sm font-medium text-gray-500">
                            Title
                          </label>
                          <h4 className="text-2xl font-bold text-gray-800 mt-1">
                            {actionItem.title}
                          </h4>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Description
                          </label>
                          <p className="text-gray-600 leading-relaxed mt-1">
                            {actionItem.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors">
                          Take Action Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Action Section
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
