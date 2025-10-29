import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import {
  MdArrowBack,
  MdCloudUpload,
  MdClose,
  MdImage,
  MdAdd,
} from "react-icons/md";

const schema = Yup.object().shape({
  blogtitle: Yup.string().required("Blog title is required"),
  description: Yup.string().required("Description is required"),
  blogname: Yup.string().required("Author name is required"),
  blogdate: Yup.string().required("Publish date is required"),
  categoryStatusid: Yup.number().required("Category is required"),
});

const categoryOptions = [
  { id: 1, status: "Kitchen Arts" },
  { id: 2, status: "Field Visit" },
  { id: 3, status: "Housekeeping" },
  { id: 4, status: "General Accounting" },
];

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data,
    loading,
    error,
    refetch: refetchBlog,
  } = useGetData(`blogsandupdates/${id}`);
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const { patch, load: patchLoading } = usePatchData();

  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  // Get available images from fileupload endpoint
  const availableImages =
    imagesData && Array.isArray(imagesData) ? imagesData : [];

  // Find the selected image object for preview
  const selectedImage = availableImages.find(
    (img) => img.id === selectedImageId
  );

  // Set initial selected image when blog data loads
  useEffect(() => {
    if (data && data.blogimageid) {
      setSelectedImageId(data.blogimageid.id);
    }
  }, [data]);

  const handleSubmit = async (values) => {
    try {
      const payload = {
        blogtitle: values.blogtitle,
        description: values.description,
        blogname: values.blogname,
        blogdate: values.blogdate,
        categoryStatusid: values.categoryStatusid,
        blogimageid: selectedImageId || null, // Send only the ID number
      };

      console.log("Updating blog with payload:", payload);

      await patch(`blogsandupdates/${id}`, payload);
      toast.success("Blog updated successfully!");
      navigate("/blogs");
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update blog!");
    }
  };

  const handleImageSelect = (imageId) => {
    setSelectedImageId(imageId);
  };

  const clearImage = () => {
    setSelectedImageId(null);
  };

  const handleNewImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, etc.)");
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      // Upload the image first
      const response = await patch("fileupload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response && response.id) {
        toast.success("Image uploaded successfully!");
        // Refetch images to get the new one
        await refetchImages();
        // Select the newly uploaded image
        setSelectedImageId(response.id);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image!");
    } finally {
      setUploadingNewImage(false);
      // Clear the file input
      event.target.value = "";
    }
  };

  const removeCurrentImage = () => {
    setSelectedImageId(null);
    toast.success("Image removed. Save to update.");
  };

  if (loading)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="space-y-4">
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-500 text-lg">Error: {error.message}</p>
          <button
            onClick={() => navigate("/blogs")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-full"
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );

  return (
    <div className="w-full py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Edit Blog</h2>
            <p className="text-gray-600 text-sm mt-1">
              Update blog information
            </p>
          </div>
          <button
            onClick={() => navigate("/blogs")}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            <MdArrowBack size={16} /> Back
          </button>
        </div>

        {data && (
          <Formik
            enableReinitialize
            initialValues={{
              blogtitle: data.blogtitle || "",
              description: data.description || "",
              blogname: data.blogname || "",
              blogdate: data.blogdate || "",
              categoryStatusid: data.categoryStatus?.id || "",
            }}
            validationSchema={schema}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit }) => (
              <Form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Blog Title */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blog Title *
                    </label>
                    <Field
                      name="blogtitle"
                      type="text"
                      placeholder="Enter blog title"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <ErrorMessage
                      name="blogtitle"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Author */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Author Name *
                    </label>
                    <Field
                      name="blogname"
                      type="text"
                      placeholder="Enter author name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <ErrorMessage
                      name="blogname"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Publish Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Publish Date *
                    </label>
                    <Field
                      name="blogdate"
                      type="text"
                      placeholder="e.g. 2025 Jan 02"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <ErrorMessage
                      name="blogdate"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Category */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <Field
                      as="select"
                      name="categoryStatusid"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      <option value="">Select a category</option>
                      {categoryOptions.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.status}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="categoryStatusid"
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
                      rows="8"
                      placeholder="Enter blog description"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Image Selection */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blog Image
                    </label>

                    {/* Current/Selected Image Preview */}
                    {selectedImage ? (
                      <div className="mb-4">
                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-sm text-green-600 font-medium">
                            Current Selected Image:
                          </span>
                          <button
                            type="button"
                            onClick={removeCurrentImage}
                            className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                          >
                            <MdClose size={16} /> Remove
                          </button>
                        </div>
                        <div className="flex items-center gap-4 p-4 border border-green-200 rounded-lg bg-green-50">
                          <img
                            src={selectedImage.imageurl}
                            alt="Selected"
                            className="w-20 h-20 object-cover rounded-md border"
                          />
                          <div>
                            <p className="font-medium text-sm">
                              Image ID: {selectedImage.id}
                            </p>
                            <p className="text-gray-500 text-xs truncate max-w-xs">
                              {selectedImage.imageurl}
                            </p>
                          </div>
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
                          Choose an image from below or upload a new one
                        </p>
                      </div>
                    )}

                    {/* Upload New Image Section */}
                    <div className="mb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Upload New Image
                      </h3>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleNewImageUpload}
                          className="hidden"
                          id="new-image-upload"
                          disabled={uploadingNewImage}
                        />
                        <label
                          htmlFor="new-image-upload"
                          className={`cursor-pointer flex flex-col items-center justify-center p-4 ${
                            uploadingNewImage
                              ? "opacity-50 cursor-not-allowed"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          {uploadingNewImage ? (
                            <>
                              <div className="animate-spin h-8 w-8 border-2 border-red-600 border-t-transparent rounded-full mb-2"></div>
                              <p className="text-gray-600 text-sm">
                                Uploading...
                              </p>
                            </>
                          ) : (
                            <>
                              <MdAdd className="text-red-600 mb-2" size={24} />
                              <p className="text-red-600 font-medium text-sm">
                                Upload New Image
                              </p>
                              <p className="text-gray-400 text-xs mt-1">
                                JPG, PNG, GIF • Max 5MB
                              </p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Available Images Grid */}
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
                          <p className="text-gray-400 text-xs mt-1">
                            Upload an image using the button above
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
                              onClick={() => handleImageSelect(image.id)}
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

                {/* Submit Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    type="submit"
                    disabled={patchLoading}
                    className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 px-8 rounded-full transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {patchLoading ? "Updating..." : "Update Blog"}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/blogs")}
                    className="bg-gray-500 hover:bg-gray-600 text-white text-sm font-semibold py-3 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                  >
                    Cancel
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
}
