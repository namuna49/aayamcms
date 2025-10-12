import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  imageid: Yup.mixed().required("Image is required"),
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
});

export default function TakeActionNow() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("takeactionnow");
  const { patchData, load: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleUpdate = async (values) => {
    try {
      const takeActionItem = data && data.length > 0 ? data[0] : null;

      if (!takeActionItem) {
        toast.error("No data found to update!");
        return;
      }

      await patchData(`takeactionnow/${takeActionItem.id}`, values);
      toast.success("Updated successfully!");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  const takeActionItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Take Action Now
          </h3>
          <p className="text-sm text-gray-600">
            Update the title, subtitle, image, and description for the Take
            Action Now section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!takeActionItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No data found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  imageid:
                    takeActionItem?.imageid?.id ||
                    takeActionItem?.imageid ||
                    "",
                  imageUrl:
                    takeActionItem?.imageid?.url ||
                    takeActionItem?.imageUrl ||
                    "",
                  title: takeActionItem?.title || "",
                  subtitle: takeActionItem?.subtitle || "",
                  description: takeActionItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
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
                              setFieldValue("imageid", file);
                              setFieldValue(
                                "imageUrl",
                                URL.createObjectURL(file)
                              );
                            }
                          }}
                          className="hidden"
                          id="take-action-image"
                        />
                        <label
                          htmlFor="take-action-image"
                          className="text-gray-500 cursor-pointer"
                        >
                          {values.imageUrl ? "Change Image" : "Upload Image"}
                        </label>
                      </div>
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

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
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading
                          ? "Updating..."
                          : "Update Take Action Now"}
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
