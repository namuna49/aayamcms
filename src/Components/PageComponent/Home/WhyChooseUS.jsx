import React, { useRef, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages, BsPlus, BsTrash } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  options: Yup.array()
    .of(Yup.string().required("Option cannot be empty"))
    .min(1, "At least one option is required"),
  imageid: Yup.mixed().required("Image is required"),
});

export default function WhyChooseUs() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("whychooseus");
  const { patchData, load: patchLoading } = usePatchData();
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const whyChooseUsItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values, { resetForm }) => {
    if (!whyChooseUsItem) {
      toast.error("No data found to update!");
      return;
    }

    try {
      let payload;

      // If the image is a File object, send as FormData
      if (values.imageid instanceof File) {
        payload = new FormData();
        payload.append("title", values.title);
        payload.append("description", values.description);
        payload.append("imageid", values.imageid);
        values.options.forEach((opt, idx) =>
          payload.append(`options[${idx}]`, opt)
        );
      } else {
        // Normal JSON payload if image is unchanged
        payload = {
          title: values.title,
          description: values.description,
          imageid: values.imageid,
          options: values.options,
        };
      }

      await patchData(`whychooseus/${whyChooseUsItem.id}`, payload);

      toast.success("Updated successfully!");
      setShowUpdateForm(false);
      refetch();
      resetForm();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info Panel */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Why Choose Us
          </h3>
          <p className="text-sm text-gray-600">
            Update the image, options, title and description.
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!whyChooseUsItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No data found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial Why Choose Us entry.
                </p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: whyChooseUsItem?.title || "",
                  description: whyChooseUsItem?.description || "",
                  options: whyChooseUsItem?.options || [""],
                  imageid: whyChooseUsItem?.imageid?.id || "",
                  imageUrl: whyChooseUsItem?.imageid?.imageurl || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue, handleSubmit, resetForm }) => (
                  <Form className="flex flex-col gap-6 transition-all duration-300">
                    {/* IMAGE SECTION */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <label
                        htmlFor="why-choose-us-image"
                        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-red-500 transition-colors duration-200 bg-gray-50 min-h-[130px]"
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
                      </label>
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
                        id="why-choose-us-image"
                      />
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* SHOW/HIDE OTHER FORM PART */}
                    {showUpdateForm && (
                      <>
                        {/* Title */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Title *
                          </label>
                          <Field
                            name="title"
                            type="text"
                            placeholder="Enter title"
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                          <ErrorMessage
                            name="title"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        {/* Options */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Options *
                          </label>
                          <FieldArray name="options">
                            {({ push, remove }) => (
                              <div className="flex flex-col gap-3">
                                {values.options.map((opt, index) => (
                                  <div
                                    key={index}
                                    className="flex gap-3 items-start"
                                  >
                                    <div className="flex-1">
                                      <Field
                                        name={`options[${index}]`}
                                        type="text"
                                        placeholder={`Option ${index + 1}`}
                                        className="w-full border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                      />
                                      <ErrorMessage
                                        name={`options[${index}]`}
                                        component="div"
                                        className="text-red-500 text-sm mt-1"
                                      />
                                    </div>
                                    {values.options.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium px-3 py-2 border border-red-200 rounded-md hover:bg-red-50 transition-colors mt-1"
                                      >
                                        <BsTrash className="text-sm" />
                                        Remove
                                      </button>
                                    )}
                                  </div>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => push("")}
                                  className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium px-4 py-2 border border-red-200 rounded-md hover:bg-red-50 transition-colors w-fit"
                                >
                                  <BsPlus className="text-lg" />
                                  Add Option
                                </button>
                              </div>
                            )}
                          </FieldArray>
                        </div>

                        {/* Description */}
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
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      {!showUpdateForm && (
                        <button
                          type="button"
                          onClick={() => setShowUpdateForm(true)}
                          className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                        >
                          Update Why Choose Us
                        </button>
                      )}
                      {showUpdateForm && (
                        <>
                          <button
                            type="submit"
                            disabled={patchLoading}
                            className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                          >
                            {patchLoading ? "Updating..." : "Save Changes"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowUpdateForm(false)}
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
