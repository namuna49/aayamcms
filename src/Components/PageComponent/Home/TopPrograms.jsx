import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { BsImages } from "react-icons/bs";

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must not exceed 100 characters"),
  subtitle: Yup.string()
    .required("Subtitle is required")
    .min(2, "Subtitle must be at least 2 characters")
    .max(200, "Subtitle must not exceed 200 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  imageid: Yup.array().of(Yup.number().required()).min(1, "Image is required"),
});

export default function TopPrograms() {
  const { data, loading, error, refetch } = useGetData("topprograms");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const topProgramsItem = data && data.length > 0 ? data[0] : null;

  const handleImageUpload = async (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://sitebackend.aayamglobal.com/fileupload",
        { method: "POST", body: formData }
      );

      const result = await response.json();
      if (response.ok && result.id) {
        setFieldValue("imageid", [result.id]);
        setFieldValue("imageUrl", result.imageurl || "");
        toast.success("Image uploaded successfully!");
      } else {
        toast.error("Upload failed!");
      }
    } catch {
      toast.error("Error uploading image!");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    if (!topProgramsItem) {
      toast.error("No top programs data found to update!");
      return;
    }

    try {
      const payload = {
        title: values.title,
        subtitle: values.subtitle,
        description: values.description,
        imageid: values.imageid,
      };

      await patchData(`topprograms/${topProgramsItem.id}`, payload);

      toast.success("Updated successfully!");
      setShowUpdateForm(false);
      refetch();
      resetForm();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed!");
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Top Programs Section
          </h3>
          <p className="text-sm text-gray-600">
            Update title, subtitle, image, and description.
          </p>
        </div>

        {/* Right panel */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!topProgramsItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No top programs data found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial entry.
                </p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: topProgramsItem?.title || "",
                  subtitle: topProgramsItem?.subtitle || "",
                  description: topProgramsItem?.description || "",
                  imageid: topProgramsItem?.imageid || [],
                  imageUrl: topProgramsItem?.imageid?.[0]?.imageurl || "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* IMAGE SECTION */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <label
                        htmlFor="top-programs-image"
                        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-red-500 transition-colors bg-gray-50 min-h-[130px]"
                      >
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
                            alt="preview"
                            className="w-40 h-40 object-cover rounded-lg shadow-md mx-auto"
                          />
                        ) : (
                          <div className="text-center">
                            <BsImages className="text-gray-400 text-4xl mb-2 mx-auto" />
                            <p className="text-gray-500 text-sm">
                              Click to upload
                            </p>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, setFieldValue)}
                          className="hidden"
                          id="top-programs-image"
                          disabled={uploading}
                        />
                      </label>
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* SHOW/ HIDE FORM */}
                    {showUpdateForm && (
                      <>
                        {formFields.map((field, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                              {field.label} *
                            </label>
                            <Field
                              name={field.name}
                              type={field.type}
                              placeholder={`Enter ${field.label.toLowerCase()}`}
                              className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500"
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
                          <Field
                            as="textarea"
                            name="description"
                            placeholder="Enter description"
                            rows={4}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          />
                          <ErrorMessage
                            name="description"
                            component="div"
                            className="text-red-500 text-sm"
                          />
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      {!showUpdateForm ? (
                        <button
                          type="button"
                          onClick={() => setShowUpdateForm(true)}
                          className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                        >
                          Update Top Programs
                        </button>
                      ) : (
                        <>
                          <button
                            type="submit"
                            disabled={patchLoading || uploading}
                            className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                          >
                            {patchLoading ? "Updating..." : "Save Changes"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowUpdateForm(false);
                              resetForm();
                            }}
                            className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
