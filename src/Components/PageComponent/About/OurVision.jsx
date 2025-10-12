import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

export default function OurVision() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("ourvision");
  const { patchData, load: patchLoading } = usePatchData();
  const { postData, load: postLoading } = usePostData();

  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleImageUpload = async (file) => {
    if (!file) return null;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://sitebackend.aayamglobal.com/imageupload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      if (response.ok && result.id) {
        toast.success("Image uploaded successfully!");
        return { id: result.id };
      } else {
        toast.error("Upload failed!");
        return null;
      }
    } catch (err) {
      toast.error("Error uploading image!");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (values) => {
    try {
      const visionItem = data && data.length > 0 ? data[0] : null;

      if (!visionItem) {
        toast.error("No data found to update!");
        return;
      }

      let imageData = visionItem?.imageid || {};

      if (selectedFile) {
        const uploadedImage = await handleImageUpload(selectedFile);
        if (!uploadedImage) return;
        imageData = uploadedImage;
      }

      const payload = {
        imageid: imageData,
        title: values.title,
        description: values.description,
      };

      await patchData(`ourvision/${visionItem.id}`, payload);
      toast.success("Updated successfully!");
      setSelectedFile(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values) => {
    try {
      let imageData = {};

      if (selectedFile) {
        const uploadedImage = await handleImageUpload(selectedFile);
        if (!uploadedImage) return;
        imageData = uploadedImage;
      }

      const payload = {
        imageid: imageData,
        title: values.title,
        description: values.description,
      };

      await postData("ourvision", payload);
      toast.success("Vision created successfully!");
      setSelectedFile(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [{ name: "title", label: "Title", type: "text" }];

  const visionItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Our Vision Section
          </h3>
          <p className="text-sm text-gray-600">
            {visionItem
              ? "Update the title, image, and description for the vision section."
              : "Create a new vision section with title, image, and description."}
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: visionItem?.title || "",
                description: visionItem?.description || "",
              }}
              validationSchema={schema}
              onSubmit={visionItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Image {!visionItem && "(Optional)"}
                    </label>
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                      {selectedFile ? (
                        <img
                          src={URL.createObjectURL(selectedFile)}
                          alt="preview"
                          className="w-48 h-48 object-cover rounded-lg mb-4 shadow-md"
                        />
                      ) : visionItem?.imageid?.url ? (
                        <img
                          src={visionItem.imageid.url}
                          alt="preview"
                          className="w-48 h-48 object-cover rounded-lg mb-4 shadow-md"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl mb-4" />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setSelectedFile(file);
                          }
                        }}
                        className="hidden"
                        id="vision-image"
                        disabled={uploading}
                      />
                      <label
                        htmlFor="vision-image"
                        className={`text-gray-500 cursor-pointer ${
                          uploading ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        {uploading
                          ? "Uploading..."
                          : selectedFile || visionItem?.imageid?.url
                          ? "Change Image"
                          : "Upload Image"}
                      </label>
                    </div>
                  </div>

                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        {field.label} *
                      </label>
                      <Field
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name={field.name}
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onBlur={(newContent) =>
                        setFieldValue("description", newContent)
                      }
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={patchLoading || postLoading || uploading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {uploading
                        ? "Uploading..."
                        : patchLoading || postLoading
                        ? "Saving..."
                        : visionItem
                        ? "Update Our Vision"
                        : "Create Our Vision"}
                    </button>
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
