import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import usePostData from "../../../lib/PostData";
import useGetData from "../../../lib/GetDatas";
import { MdCloudUpload, MdClose, MdImage, MdArrowBack } from "react-icons/md";

const schema = Yup.object().shape({
  date: Yup.string().required("Date is required"),
  event: Yup.string().required("Event title is required"),
  description: Yup.string().required("Description is required"),
});

export default function AddNotice() {
  const { post: postNotice, load: postingNotice } = usePostData();
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const navigate = useNavigate();

  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  const availableImages = Array.isArray(imagesData) ? imagesData : [];
  const selectedImage = availableImages.find(
    (img) => img.id === selectedImageId
  );

  // Handle new image upload
  const handleNewImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("images", file); // backend expects 'images' key

      const res = await fetch(
        "https://sitebackend.aayamglobal.com/fileupload/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data && data.length && data[0].id) {
        toast.success("Image uploaded successfully!");
        await refetchImages(); // refresh the list of images
        setSelectedImageId(data[0].id); // auto-select uploaded image
      } else {
        throw new Error("Upload failed or invalid response");
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image!");
    } finally {
      setUploadingNewImage(false);
      event.target.value = "";
    }
  };

  const clearImage = () => setSelectedImageId(null);

  // Handle notice submission
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        date: values.date,
        event: values.event,
        description: values.description,
        imageid: selectedImageId ? { id: selectedImageId } : {},
      };

      console.log("Submitting notice:", payload);

      await postNotice("notices", payload);
      toast.success("Notice added successfully!");
      resetForm();
      setSelectedImageId(null);
      navigate("/notices");
    } catch (err) {
      console.error("Add notice error:", err);
      toast.error("Failed to add notice!");
    }
  };

  return (
    <div className="w-full py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Add New Notice
            </h2>
            <p className="text-gray-600 text-sm mt-1">Create a new notice</p>
          </div>
          <button
            onClick={() => navigate("/notices")}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition"
          >
            <MdArrowBack size={16} /> Back to Notices
          </button>
        </div>

        <Formik
          initialValues={{ date: "", event: "", description: "" }}
          validationSchema={schema}
          onSubmit={handleSubmit}
        >
          {({ handleSubmit }) => (
            <Form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <Field
                    name="date"
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <ErrorMessage
                    name="date"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Event Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Title *
                  </label>
                  <Field
                    name="event"
                    type="text"
                    placeholder="Enter event title"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <ErrorMessage
                    name="event"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <Field
                    as="textarea"
                    name="description"
                    rows="6"
                    placeholder="Enter notice description"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 resize-vertical"
                  />
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Notice Image */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notice Image
                  </label>

                  {selectedImage ? (
                    <div className="mb-4 p-4 border border-green-200 rounded-lg bg-green-50 flex items-center gap-4">
                      <img
                        src={selectedImage.imageurl}
                        alt="Selected"
                        className="w-20 h-20 object-cover rounded-md border"
                      />
                      <div>
                        <p className="text-sm font-medium">
                          Image ID: {selectedImage.id}
                        </p>
                        <button
                          type="button"
                          onClick={clearImage}
                          className="text-red-600 text-sm mt-1 flex items-center gap-1"
                        >
                          <MdClose size={16} /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                      <MdCloudUpload
                        className="mx-auto text-gray-400 mb-3"
                        size={48}
                      />
                      <p className="text-gray-500 mb-2">No image selected</p>
                      <p className="text-gray-400 text-sm mb-4">
                        Choose an image below or upload a new one
                      </p>
                    </div>
                  )}

                  {/* Upload New Image */}
                  <label className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-3 px-4 rounded-lg cursor-pointer transition border border-gray-300 mb-4">
                    <MdCloudUpload size={20} />
                    {uploadingNewImage ? "Uploading..." : "Upload New Image"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewImageUpload}
                      className="hidden"
                      disabled={uploadingNewImage}
                    />
                  </label>
                  <p className="text-gray-500 text-xs mt-2 text-center">
                    Supported formats: JPEG, PNG, GIF • Max size: 5MB
                  </p>

                  {/* Available Images */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      Available Images ({availableImages.length})
                    </h3>
                    {availableImages.length === 0 ? (
                      <div className="text-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                        <MdImage
                          className="mx-auto text-gray-400 mb-2"
                          size={32}
                        />
                        <p className="text-gray-500 text-sm">
                          No images available
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-60 overflow-y-auto p-2 border border-gray-200 rounded-lg">
                        {availableImages.map((image) => (
                          <div
                            key={image.id}
                            className={`relative cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
                              selectedImageId === image.id
                                ? "border-red-500 ring-2 ring-red-200"
                                : "border-gray-200 hover:border-gray-400"
                            }`}
                            onClick={() => setSelectedImageId(image.id)}
                          >
                            <img
                              src={image.imageurl}
                              alt={`Image ${image.id}`}
                              className="w-full h-20 object-cover"
                              onError={(e) => {
                                e.target.src =
                                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='10' fill='%239ca3af'%3EImage%3C/text%3E%3C/svg%3E";
                              }}
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 text-center">
                              ID: {image.id}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  type="submit"
                  disabled={postingNotice || uploadingNewImage}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 px-8 rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {postingNotice ? "Creating..." : "Create Notice"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/notices")}
                  className="bg-gray-500 hover:bg-gray-600 text-white text-sm font-semibold py-3 px-6 rounded-full transition"
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
