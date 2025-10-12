import React, { useRef, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdDelete } from "react-icons/md";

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
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      toast.error("Delete functionality requires DELETE hook");
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Why Choose Us
          </h3>
          <p className="text-sm text-gray-600">
            Upload an image, add options, and update the title & description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
                options: editItem?.options?.length ? editItem.options : [""],
                imageid: editItem ? editItem.imageid : "",
                imageUrl: editItem ? editItem.imageUrl : "",
              }}
              validationSchema={schema}
              onSubmit={async (values, { resetForm }) => {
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

                  if (editItem) {
                    await patchData(`whychooseus/${editItem.id}`, formData);
                    setEditItem(null);
                    toast.success("Updated successfully!");
                  } else {
                    // POST functionality would go here
                    toast.success("Create functionality requires POST hook");
                  }
                  resetForm();
                  setTimeout(() => refetch(), 200);
                } catch (err) {
                  console.error(err);
                  toast.error("Something went wrong. Please try again.");
                }
              }}
            >
              {({ values, setFieldValue, handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Display Existing Data */}
                  <div className="grid grid-cols-2 gap-5 mt-6">
                    {data.map((val, i) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md font-semibold shadow-md flex flex-col items-center justify-center py-10"
                      >
                        {val.imageUrl && (
                          <img
                            src={val.imageUrl}
                            alt={val.title}
                            className="h-20 w-20 object-cover rounded-full mb-4"
                          />
                        )}
                        <div className="text-xl font-bold text-gray-600 text-center">
                          {val.title}
                        </div>
                        <div className="text-sm text-center text-red-600 tracking-wide capitalize mt-2">
                          {val.options?.join(", ")}
                        </div>

                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                          <div
                            onClick={() => handleDelete(val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center"
                          >
                            <MdDelete />
                          </div>

                          {/* Edit */}
                          <div
                            onClick={() => setEditItem(val)}
                            className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded"
                          >
                            Edit
                          </div>
                        </div>
                      </div>
                    ))}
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
