import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
  imageid: Yup.array().of(Yup.number().required()).min(1, "Image is required"),
});

export default function TopPrograms() {
  const { data, loading, error, refetch } = useGetData("topprograms");
  const { patchData, load: patchLoading } = usePatchData();

  const [uploading, setUploading] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleImageUpload = async (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://sitebackend.aayamglobal.com/fileupload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      if (response.ok && result.id) {
        setFieldValue("imageid", [result.id]);
        toast.success("Image uploaded successfully!");
      } else {
        toast.error("Upload failed!");
      }
    } catch (err) {
      toast.error("Error uploading image!");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (values) => {
    try {
      const topProgramsItem = data && data.length > 0 ? data[0] : null;

      if (!topProgramsItem) {
        toast.error("No data found to update!");
        return;
      }

      await patchData(`topprograms/${topProgramsItem.id}`, values);
      toast.success("Updated successfully!");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  const topProgramsItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Top Programs Section
          </h3>
          <p className="text-sm text-gray-600">
            Update title, subtitle, image, and description for your top
            programs.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!topProgramsItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No top programs data found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: topProgramsItem?.title || "",
                  subtitle: topProgramsItem?.subtitle || "",
                  description: topProgramsItem?.description || "",
                  imageid: topProgramsItem?.imageid || [],
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Title *
                      </label>
                      <Field
                        name="title"
                        type="text"
                        placeholder="Enter title"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle *
                      </label>
                      <Field
                        name="subtitle"
                        type="text"
                        placeholder="Enter subtitle"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="subtitle"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <Field
                        as="textarea"
                        name="description"
                        placeholder="Enter description"
                        rows="4"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                        {topProgramsItem?.image?.[0]?.url ? (
                          <img
                            src={topProgramsItem.image[0].url}
                            alt="preview"
                            className="w-48 h-48 object-cover rounded-lg mb-4 shadow-md"
                          />
                        ) : (
                          <BsImages className="text-gray-300 text-5xl mb-4" />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, setFieldValue)}
                          className="hidden"
                          id="top-programs-image"
                          disabled={uploading}
                        />
                        <label
                          htmlFor="top-programs-image"
                          className={`text-gray-500 cursor-pointer ${
                            uploading ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                        >
                          {uploading ? "Uploading..." : "Change Image"}
                        </label>
                      </div>
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading || uploading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Top Programs"}
                      </button>

                      <button
                        type="button"
                        onClick={() => resetForm()}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Reset
                      </button>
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
