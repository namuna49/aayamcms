import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import usePostData from "../../../lib/PostData";
import useGetData from "../../../lib/GetDatas";
import { MdCloudUpload, MdClose, MdImage } from "react-icons/md";

const TeamSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  facebooklink: Yup.string().url("Must be a valid URL").nullable(),
  instagramlink: Yup.string().url("Must be a valid URL").nullable(),
  linkedinlink: Yup.string().url("Must be a valid URL").nullable(),
});

export default function AddTeam() {
  const { post, load } = usePostData();
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const navigate = useNavigate();
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  const availableImages =
    imagesData && Array.isArray(imagesData) ? imagesData : [];

  const selectedImage = availableImages.find(
    (img) => img.id === selectedImageId
  );

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (!selectedImageId) {
        toast.error("Please select a profile image");
        return;
      }

      const payload = {
        imageid: selectedImageId,
        name: values.name,
        position: values.position,
        description: values.description,
        facebooklink: values.facebooklink || "",
        instagramlink: values.instagramlink || "",
        linkedinlink: values.linkedinlink || "",
      };

      await post("aboutusteams", payload);
      toast.success("Team member added successfully!");
      resetForm();
      setSelectedImageId(null);
      navigate("/team");
    } catch (error) {
      console.error("Add team error:", error);
      toast.error("Failed to add team member!");
    }
  };

  const handleImageSelect = (imageId) => setSelectedImageId(imageId);
  const clearImage = () => setSelectedImageId(null);

  const handleNewImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, etc.)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const response = await post("fileupload/upload", formData);
      const imageId =
        response?.data?._id ||
        response?.data?.id ||
        response?.data?.data?._id ||
        response?.data?.data?.id;

      if (imageId) {
        toast.success("Image uploaded successfully!");
        await refetchImages();
        setSelectedImageId(imageId);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image!");
    } finally {
      setUploadingNewImage(false);
      event.target.value = "";
    }
  };

  return (
    <div className="w-full py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Add New Team Member
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Create a new team member profile
            </p>
          </div>
          <button
            onClick={() => navigate("/team")}
            className="bg-gray-600 hover:bg-gray-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Back to Team
          </button>
        </div>

        <Formik
          initialValues={{
            name: "",
            position: "",
            description: "",
            facebooklink: "",
            instagramlink: "",
            linkedinlink: "",
          }}
          validationSchema={TeamSchema}
          onSubmit={handleSubmit}
        >
          {({ handleSubmit }) => (
            <Form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Field
                    name="name"
                    type="text"
                    placeholder="Enter full name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position *
                  </label>
                  <Field
                    name="position"
                    type="text"
                    placeholder="Enter position"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <ErrorMessage
                    name="position"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <Field
                  as="textarea"
                  name="description"
                  rows="4"
                  placeholder="Describe team member’s background and role"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-vertical"
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Image Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image *
                </label>

                {selectedImage ? (
                  <div className="mb-4">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-sm text-green-600 font-medium">
                        Selected Image:
                      </span>
                      <button
                        type="button"
                        onClick={clearImage}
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
                        Upload an image using the button below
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

                <div className="mt-4">
                  <label className="text-sm text-gray-700 font-medium mb-2 block">
                    Or Upload New Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleNewImageUpload}
                    disabled={uploadingNewImage}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Facebook
                  </label>
                  <Field
                    name="facebooklink"
                    type="url"
                    placeholder="https://facebook.com/username"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instagram
                  </label>
                  <Field
                    name="instagramlink"
                    type="url"
                    placeholder="https://instagram.com/username"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn
                  </label>
                  <Field
                    name="linkedinlink"
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  type="submit"
                  disabled={load}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 px-8 rounded-full transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {load ? "Creating..." : "Create Team Member"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/team")}
                  className="bg-gray-500 hover:bg-gray-600 text-white text-sm font-semibold py-3 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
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
