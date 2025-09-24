import React, { useRef } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  title: Yup.string()
    .required("Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(200, "Title must not exceed 200 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  options: Yup.array()
    .of(Yup.string().required("Option cannot be empty"))
    .min(1, "At least one option is required"),
  imageid: Yup.mixed()
    .required("Image is required")
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return false;
      if (typeof value === "number") return true;
      return [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "image/gif",
        "image/webp",
      ].includes(value.type);
    })
    .test("fileSize", "File too large (max 5MB)", (value) => {
      if (!value || typeof value === "number") return true;
      return value.size <= 5 * 1024 * 1024;
    }),
});

export default function WhyChooseUs() {
  const editor = useRef(null);
  const { loading, error, data } = useGetData("whychooseus");
  const { patchData, loading: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading data...</p>;

  return (
    <div className="w-full mt-10">
      <div className="flex justify-between w-11/12 mx-auto gap-10">
        <div>
          <h3 className="text-xl font-semibold border-b-2 w-fit border-red-600 mb-2">
            Why Choose Us
          </h3>
          <p className="text-sm text-gray-600">
            Upload an image, add options, and update the title & description.
          </p>
        </div>

        <div className="w-2/3">
          <div className="w-full flex flex-col gap-12 bg-white rounded-xl shadow-xl p-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: data?.[0]?.title || "",
                description: data?.[0]?.description || "",
                options: data?.[0]?.options?.length ? data[0].options : [""],
                imageid: data?.[0]?.imageid || "",
                imageUrl: data?.[0]?.imageUrl || "",
              }}
              validationSchema={schema}
              onSubmit={async (values) => {
                try {
                  const formData = new FormData();
                  formData.append("title", values.title);
                  formData.append("description", values.description);
                  values.options.forEach((opt, i) =>
                    formData.append(`options[${i}]`, opt)
                  );

                  if (values.imageid instanceof File) {
                    formData.append("image", values.imageid);
                  } else if (values.imageid) {
                    formData.append("imageid", values.imageid);
                  }

                  const itemId = data?.[0]?.id;
                  if (!itemId) {
                    toast.error("No item found to update");
                    return;
                  }

                  await patchData(`whychooseus/${itemId}`, formData);
                  toast.success("Updated successfully!");
                } catch (err) {
                  console.error(err);
                  toast.error("Something went wrong. Please try again.");
                }
              }}
            >
              {({ values, setFieldValue }) => (
                <Form className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="image"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl" />
                      )}
                    </label>
                    <input
                      id="image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("imageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />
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
                            className="mt-1 text-blue-600 font-semibold"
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

                  <button
                    type="submit"
                    disabled={patchLoading}
                    className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {patchLoading ? "Updating..." : "Submit"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
