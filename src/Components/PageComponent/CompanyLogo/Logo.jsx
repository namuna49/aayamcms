import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdCloudUpload, MdImage } from "react-icons/md";

const schema = Yup.object().shape({
  logo: Yup.mixed()
    .required("Logo file is required")
    .test("fileSize", "File too large", (value) => {
      if (!value) return false;
      return value.size <= 5 * 1024 * 1024;
    })
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return false;
      return [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/svg+xml",
        "image/webp",
      ].includes(value.type);
    }),
});

export default function CompanyLogo() {
  const { data, loading, error, refetch } = useGetData("companylogo");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;

  const logoData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`companylogo/${id}`);
      toast.success("Company logo deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleImageChange = (event, setFieldValue) => {
    const file = event.currentTarget.files[0];
    if (file) {
      setFieldValue("logo", file);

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
        setFieldValue("logo", file);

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
    if (values.logo) {
      formData.append("logo", values.logo);
    }

    try {
      if (editItem) {
        await patch("companylogo", editItem.id, formData);
        setEditItem(null);
        toast.success("Company logo updated successfully!");
      } else {
        await post("companylogo", formData);
        toast.success("Company logo uploaded successfully!");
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
            Company Logo Management
          </h3>
          <p className="text-sm text-gray-600">
            Upload and manage your company's official logo.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                logo: null,
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Upload Company Logo *
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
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
                        id="company-logo-upload"
                      />
                      <label
                        htmlFor="company-logo-upload"
                        className="cursor-pointer flex flex-col items-center justify-center"
                      >
                        {previewImage ? (
                          <div className="mb-4">
                            <div className="w-64 h-32 mx-auto border-2 border-gray-200 rounded-lg bg-white p-4 flex items-center justify-center">
                              <img
                                src={previewImage}
                                alt="Logo preview"
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <p className="text-sm text-green-600 mt-2">
                              Logo selected
                            </p>
                          </div>
                        ) : editItem && editItem.logo?.url ? (
                          <div className="mb-4">
                            <div className="w-64 h-32 mx-auto border-2 border-gray-200 rounded-lg bg-white p-4 flex items-center justify-center">
                              <img
                                src={editItem.logo.url}
                                alt="Current company logo"
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <p className="text-sm text-gray-600 mt-2">
                              Current company logo
                            </p>
                          </div>
                        ) : (
                          <>
                            <MdCloudUpload className="text-5xl text-gray-400 mb-4" />
                            <p className="text-lg text-gray-600 mb-2 font-medium">
                              {editItem
                                ? "Replace Logo"
                                : "Upload Company Logo"}
                            </p>
                            <p className="text-sm text-gray-500 mb-1">
                              Click to browse or drag and drop
                            </p>
                            <p className="text-xs text-gray-400">
                              PNG, JPG, SVG, WEBP • Max 5MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>

                    <ErrorMessage
                      name="logo"
                      component="div"
                      className="text-red-500 text-sm mt-2"
                    />

                    {values.logo && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700">
                          File Details:
                        </p>
                        <div className="text-xs text-gray-600 mt-1 space-y-1">
                          <p>Name: {values.logo.name}</p>
                          <p>Type: {values.logo.type}</p>
                          <p>
                            Size: {(values.logo.size / 1024 / 1024).toFixed(2)}{" "}
                            MB
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading || !values.logo}
                      className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2"
                    >
                      {postLoading || patchLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          {editItem ? "Updating..." : "Uploading..."}
                        </>
                      ) : (
                        <>
                          <MdCloudUpload size={18} />
                          {editItem ? "Update Logo" : "Upload Logo"}
                        </>
                      )}
                    </button>

                    {(editItem || values.logo) && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          setPreviewImage(null);
                          resetForm();
                        }}
                        className="bg-gray-500 hover:bg-gray-600 transition text-white font-semibold py-3 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>

            {/* Company Logos List */}
            <div className="mt-8 border-t pt-8">
              <h4 className="text-lg font-semibold text-gray-800 mb-6">
                Company Logos ({logoData.length})
              </h4>

              {logoData.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {logoData.map((logo) => (
                    <div
                      key={logo.id}
                      className="bg-white group relative overflow-hidden rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all duration-300"
                    >
                      {/* Logo Preview */}
                      <div className="aspect-video w-full bg-white border-2 border-gray-100 rounded-lg p-4 flex items-center justify-center">
                        {logo.logo?.url ? (
                          <img
                            src={logo.logo.url}
                            alt="Company logo"
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <div className="text-gray-400 text-center">
                            <MdImage size={48} />
                            <p className="text-sm mt-2">No Logo</p>
                          </div>
                        )}
                      </div>

                      {/* Logo Info */}
                      <div className="mt-4 text-center">
                        <p className="text-xs text-gray-500 font-mono truncate">
                          ID: {logo.id}
                        </p>
                        {logo.logo?.filename && (
                          <p className="text-xs text-gray-600 truncate mt-1">
                            {logo.logo.filename}
                          </p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => handleDelete(logo.id)}
                          className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors"
                        >
                          <MdDelete size={16} />
                        </button>

                        <button
                          onClick={() => {
                            setEditItem(logo);
                            if (logo.logo?.url) {
                              setPreviewImage(logo.logo.url);
                            }
                          }}
                          className="h-8 w-8 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors"
                        >
                          <MdCloudUpload size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                  <MdImage className="text-6xl text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No Company Logo Uploaded
                  </h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Upload your company's official logo using the form above.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
