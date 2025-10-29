import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import usePostData from "../../../lib/PostData";
import { MdCloudUpload, MdCancel } from "react-icons/md";

const schema = Yup.object().shape({
  imageFile: Yup.mixed().required("Image is required"),
});

export default function AddImage() {
  const navigate = useNavigate();
  const { post: postData, load: postLoading } = usePostData();
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const generatePreview = (file) => {
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Add Image</h2>

      <Formik
        initialValues={{ imageFile: null }}
        validationSchema={schema}
        onSubmit={async (values, { resetForm }) => {
          try {
            const formData = new FormData();
            formData.append("images", values.imageFile); // ✅ key fixed
            await postData("fileupload/upload", formData, resetForm);
            toast.success("Image uploaded successfully!");
            navigate("/images");
          } catch {
            toast.error("Upload failed!");
          }
        }}
      >
        {({ setFieldValue, handleSubmit }) => (
          <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50 h-64 cursor-pointer hover:bg-gray-100 transition"
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                setFieldValue("imageFile", file);
                generatePreview(file);
              }}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-40 w-40 object-cover rounded-lg mb-3"
                />
              ) : (
                <p className="text-gray-500">
                  Drag & drop an image here or click to select
                </p>
              )}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  setFieldValue("imageFile", file);
                  generatePreview(file);
                }}
              />
              <ErrorMessage
                name="imageFile"
                component="div"
                className="text-red-500 text-xs mt-2"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={postLoading}
                className={`px-6 py-2 rounded-full bg-red-600 text-white flex items-center gap-2 ${
                  postLoading
                    ? "bg-red-400 cursor-not-allowed"
                    : "hover:bg-red-700"
                }`}
              >
                <MdCloudUpload /> {postLoading ? "Uploading..." : "Upload"}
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
