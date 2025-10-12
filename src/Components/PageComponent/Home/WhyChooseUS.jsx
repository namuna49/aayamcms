import React, { useRef, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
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
  const { patchData, loading: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleUpdate = async (values) => {
    try {
      const whyChooseUsItem = data && data.length > 0 ? data[0] : null;

      if (!whyChooseUsItem) {
        toast.error("No data found to update!");
        return;
      }

      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      values.options.forEach((opt, i) => formData.append(`options[${i}]`, opt));

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      } else if (values.imageid) {
        formData.append("imageid", values.imageid);
      }

      await patchData(`whychooseus/${whyChooseUsItem.id}`, formData);
      toast.success("Updated successfully!");
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Update failed. Please try again.");
    }
  };

  const whyChooseUsItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Why Choose Us
          </h3>
          <p className="text-sm text-gray-600">
            Update the image, options, title and description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!whyChooseUsItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No data found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: whyChooseUsItem?.title || "",
                  description: whyChooseUsItem?.description || "",
                  options: whyChooseUsItem?.options?.length
                    ? whyChooseUsItem.options
                    : [""],
                  imageid:
                    whyChooseUsItem?.imageid?.id ||
                    whyChooseUsItem?.imageid ||
                    "",
                  imageUrl:
                    whyChooseUsItem?.imageid?.imageurl ||
                    whyChooseUsItem?.imageUrl ||
                    "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue, handleSubmit, resetForm }) => (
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
                          id="why-choose-us-image"
                        />
                        <label
                          htmlFor="why-choose-us-image"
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
                        Options *
                      </label>
                      <FieldArray name="options">
                        {({ push, remove }) => (
                          <div className="flex flex-col gap-3">
                            {values.options.map((opt, index) => (
                              <div
                                key={index}
                                className="flex gap-2 items-center"
                              >
                                <Field
                                  name={`options[${index}]`}
                                  type="text"
                                  placeholder={`Option ${index + 1}`}
                                  className="border border-gray-300 px-4 py-2 rounded-md outline-0 flex-1"
                                />
                                {values.options.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="text-red-600 font-semibold px-3 py-1 border border-red-600 rounded-md hover:bg-red-100 transition"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => push("")}
                              className="mt-1 text-red-600 font-semibold"
                            >
                              Add Option
                            </button>
                            <ErrorMessage
                              name="options"
                              component="div"
                              className="text-red-500 text-sm"
                            />
                          </div>
                        )}
                      </FieldArray>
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
                        {patchLoading ? "Updating..." : "Update Why Choose Us"}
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
