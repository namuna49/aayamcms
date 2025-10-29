import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import usePatchData from "../../../lib/PatchData";
import { MdCloudUpload, MdCancel } from "react-icons/md";

const schema = Yup.object().shape({
  imageFile: Yup.mixed()
    .required("Image is required")
    .test("fileSize", "File too large (max 5MB)", (value) => {
      if (!value) return true;
      return value.size <= 5 * 1024 * 1024;
    })
    .test(
      "fileType",
      "Unsupported format (JPEG, PNG, GIF, WebP only)",
      (value) => {
        if (!value) return true;
        return ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(
          value.type
        );
      }
    ),
});

export default function EditImage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { patchData, load: patchLoading } = usePatchData();
  const [preview, setPreview] = useState(state?.image?.imageurl || null);

  if (!state?.image) {
    navigate("/images");
    return null;
  }

  const handleSubmit = async (values) => {
    try {
      if (!values.imageFile) {
        toast.error("Please select a new image file");
        return;
      }

      // First, upload the new image using the POST endpoint
      const uploadFormData = new FormData();
      uploadFormData.append("images", values.imageFile);

      // Upload the new image first
      const uploadResponse = await fetch(
        "https://sitebackend.aayamglobal.com/fileupload/upload",
        {
          method: "POST",
          body: uploadFormData,
          // headers will be automatically set by browser for FormData
        }
      );

      if (!uploadResponse.ok) {
        throw new Error(`Upload failed with status: ${uploadResponse.status}`);
      }

      const uploadedImages = await uploadResponse.json();

      // Get the new image URL from the upload response
      // Assuming the response contains the new image URL
      const newImageUrl =
        uploadedImages[0]?.imageurl || uploadedImages.imageurl;

      if (!newImageUrl) {
        throw new Error("Could not get new image URL from upload response");
      }

      // Now update the image record using PATCH with JSON data
      const patchPayload = {
        images: newImageUrl, // This should be the URL string of the new image
      };

      await patchData(`fileupload/${state.image.id}`, patchPayload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      toast.success("Image updated successfully!");
      navigate("/images");
    } catch (error) {
      console.error("Update error:", error);
      toast.error(`Update failed: ${error.message || "Unknown error"}`);
    }
  };

  const handleFileChange = (e, setFieldValue) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, WebP)");
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    setFieldValue("imageFile", file);

    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Edit Image</h2>

      {/* Current Image Preview */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-medium text-gray-700 mb-3">
          Current Image:
        </h3>
        <img
          src={state.image.imageurl}
          alt="Current"
          className="h-32 w-auto object-cover rounded-lg border border-gray-300 mx-auto"
          onError={(e) => {
            e.target.src = "/placeholder.jpg";
          }}
        />
        <p className="text-sm text-gray-500 mt-2 text-center">
          ID: {state.image.id}
        </p>
      </div>

      <Formik
        initialValues={{ imageFile: null }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, handleSubmit, isSubmitting, values }) => (
          <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col items-center border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50">
              <h3 className="text-lg font-medium text-gray-700 mb-3">
                New Image:
              </h3>

              {preview && (
                <div className="text-center mb-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-40 w-auto object-cover rounded-lg mx-auto border border-gray-300"
                  />
                  <p className="text-sm text-gray-600 mt-2">
                    {values.imageFile?.name} (
                    {(values.imageFile?.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                </div>
              )}

              <input
                type="file"
                id="imageUpload"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFieldValue)}
              />
              <label
                htmlFor="imageUpload"
                className="cursor-pointer px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition flex items-center gap-2"
              >
                <MdCloudUpload /> Choose New Image
              </label>

              <ErrorMessage
                name="imageFile"
                component="div"
                className="text-red-500 text-xs mt-2 text-center"
              />

              <p className="text-xs text-gray-500 mt-2 text-center">
                Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)
              </p>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                type="submit"
                disabled={patchLoading || isSubmitting || !values.imageFile}
                className={`px-6 py-2 rounded-full text-white flex items-center gap-2 ${
                  patchLoading || isSubmitting || !values.imageFile
                    ? "bg-red-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                <MdCloudUpload />
                {patchLoading || isSubmitting ? "Updating..." : "Update Image"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/images")}
                className="px-6 py-2 rounded-full bg-gray-400 text-white hover:bg-gray-500 flex items-center gap-2"
              >
                <MdCancel /> Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
