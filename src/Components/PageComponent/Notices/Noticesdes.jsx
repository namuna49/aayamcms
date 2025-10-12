import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import {
  MdDelete,
  MdCloudUpload,
  MdCalendarToday,
  MdEvent,
} from "react-icons/md";

const schema = Yup.object().shape({
  date: Yup.string().required("Date is required"),
  event: Yup.string().required("Event title is required"),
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

export default function Noticesdes() {
  const { data, loading, error, refetch } = useGetData("notices");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const noticesData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`notices/${id}`);
      toast.success("Notice deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("date", values.date);
      formData.append("event", values.event);
      formData.append("description", values.description);
      if (values.image instanceof File) {
        formData.append("image", values.image);
      }

      await patchData(`notices/${editItem.id}`, formData);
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
      formData.append("date", values.date);
      formData.append("event", values.event);
      formData.append("description", values.description);
      if (values.image) {
        formData.append("image", values.image);
      }

      await post("notices", formData, resetForm);
      toast.success("Created successfully!");
      setPreviewImage(null);
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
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

  const formFields = [
    {
      name: "date",
      label: "Date",
      type: "date",
      icon: MdCalendarToday,
    },
    {
      name: "event",
      label: "Event Title",
      type: "text",
      placeholder: "Enter event title",
      icon: MdEvent,
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Notices Management
          </h3>
          <p className="text-sm text-gray-600">
            Manage notices with dates, events, descriptions, and images.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                date: editItem ? editItem.date : "",
                event: editItem ? editItem.event : "",
                description: editItem ? editItem.description : "",
                image: null,
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Date and Event */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
                          {field.label} *
                        </label>
                        <div className="relative">
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full"
                          />
                          <field.icon
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                          />
                        </div>
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}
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
                      placeholder="Enter notice description"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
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
                      Notice Image
                    </label>

                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer
                        ${
                          dragOver
                            ? "border-blue-400 bg-blue-50"
                            : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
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
                        id="notice-image-upload"
                      />
                      <label
                        htmlFor="notice-image-upload"
                        className="cursor-pointer flex flex-col items-center justify-center"
                      >
                        {previewImage ? (
                          <div className="mb-4">
                            <img
                              src={previewImage}
                              alt="Preview"
                              className="w-32 h-32 object-cover rounded-lg mx-auto border border-gray-300"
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
                              className="w-32 h-32 object-cover rounded-lg mx-auto border border-gray-300"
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
                          setPreviewImage(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Display Data - Updated to match styling */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current Notices
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {noticesData.map((notice) => (
                        <div
                          key={notice.id}
                          className="bg-gray-100 group relative overflow-clip 
                            w-full rounded-lg shadow-md p-0 border border-gray-200"
                        >
                          {/* Image */}
                          <div className="aspect-video w-full overflow-hidden bg-gray-100">
                            {notice.imageid?.url ? (
                              <img
                                src={notice.imageid.url}
                                alt={notice.event}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                                <MdEvent size={48} />
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="p-4">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <div className="w-full">
                                  <div className="flex items-center gap-2 mb-2">
                                    <MdCalendarToday
                                      className="text-red-600"
                                      size={16}
                                    />
                                    <span className="text-sm font-medium text-gray-600">
                                      {new Date(notice.date).toLocaleDateString(
                                        "en-US",
                                        {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                        }
                                      )}
                                    </span>
                                  </div>
                                  <div className="text-lg font-bold text-gray-800 mb-2">
                                    {notice.event}
                                  </div>
                                  <div className="text-sm text-gray-700 line-clamp-3">
                                    {notice.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons - Same as Milestone */}
                          <div className="flex gap-3 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button
                              onClick={() => handleDelete(notice.id)}
                              disabled={deleting}
                              className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                              <MdDelete />
                            </button>

                            <button
                              onClick={() => {
                                setEditItem(notice);
                                if (notice.imageid?.url) {
                                  setPreviewImage(notice.imageid.url);
                                }
                              }}
                              className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium text-sm rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {noticesData.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No notices added yet. Create your first notice above.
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
