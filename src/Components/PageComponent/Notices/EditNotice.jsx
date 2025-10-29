import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdCloudUpload, MdClose, MdImage, MdArrowBack } from "react-icons/md";

const schema = Yup.object().shape({
  date: Yup.string().required("Date is required"),
  event: Yup.string().required("Event title is required"),
  description: Yup.string().required("Description is required"),
});

export default function EditNotice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: noticeData, loading, error } = useGetData(`notices/${id}`);
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const { patch, load: patchLoading } = usePatchData();

  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  const availableImages =
    imagesData && Array.isArray(imagesData) ? imagesData : [];
  const selectedImage = availableImages.find(
    (img) => img.id === selectedImageId
  );

  useEffect(() => {
    if (noticeData && noticeData.imageid) {
      setSelectedImageId(noticeData.imageid.id || null);
    }
  }, [noticeData]);

  const handleSubmit = async (values) => {
    try {
      const payload = {
        date: values.date,
        event: values.event,
        description: values.description,
        imageid: selectedImageId ? { id: selectedImageId } : {},
      };

      console.log("Update payload:", payload);

      await patch(`notices/${id}`, payload);
      toast.success("Notice updated successfully!");
      navigate("/notices");
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update notice!");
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

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await patch("fileupload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response && response.id) {
        toast.success("Image uploaded successfully!");
        await refetchImages();
        setSelectedImageId(response.id);
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image!");
    } finally {
      setUploadingNewImage(false);
      event.target.value = "";
    }
  };

  if (loading)
    return <p className="text-center py-10">Loading notice data...</p>;
  if (error)
    return (
      <p className="text-center py-10 text-red-500">
        Error loading notice: {error.message}
      </p>
    );

  return (
    <div className="w-full py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Edit Notice</h2>
            <p className="text-gray-600 text-sm mt-1">
              Update notice information
            </p>
          </div>
          <button
            onClick={() => navigate("/notices")}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            <MdArrowBack size={16} /> Back to Notices
          </button>
        </div>

        {noticeData && (
          <Formik
            enableReinitialize
            initialValues={{
              date: noticeData?.date || "",
              event: noticeData?.event || "",
              description: noticeData?.description || "",
            }}
            validationSchema={schema}
            onSubmit={handleSubmit}
          >
            {({ handleSubmit }) => (
              <Form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date *
                    </label>
                    <Field
                      name="date"
                      type="date"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <ErrorMessage
                      name="date"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Event Title *
                    </label>
                    <Field
                      name="event"
                      type="text"
                      placeholder="Enter event title"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <ErrorMessage
                      name="event"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="6"
                      placeholder="Enter notice description"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notice Image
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
                      </div>
                    )}

                    <div className="mb-4">
                      <label className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-3 px-4 rounded-lg cursor-pointer transition border border-gray-300">
                        <MdCloudUpload size={20} />
                        {uploadingNewImage
                          ? "Uploading..."
                          : "Upload New Image"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleNewImageUpload}
                          className="hidden"
                          disabled={uploadingNewImage}
                        />
                      </label>
                    </div>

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
                              onClick={() => handleImageSelect(image.id)}
                            >
                              <img
                                src={image.imageurl}
                                alt={`Image ${image.id}`}
                                className="w-full h-20 object-cover"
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

                <div className="flex gap-3 pt-4 border-t">
                  <button
                    type="submit"
                    disabled={patchLoading || uploadingNewImage}
                    className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 px-8 rounded-full transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {patchLoading ? "Updating..." : "Update Notice"}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/notices")}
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
