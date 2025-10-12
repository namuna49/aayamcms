import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import JoditEditor from "jodit-react";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const validationSchema = Yup.object({
  imageid: Yup.mixed()
    .required("Image is required")
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return false;
      if (typeof value === "number") return true;
      return (
        value &&
        [
          "image/jpeg",
          "image/png",
          "image/jpg",
          "image/gif",
          "image/webp",
        ].includes(value.type)
      );
    })
    .test("fileSize", "File too large (max 5MB)", (value) => {
      if (!value || typeof value === "number") return true;
      return value.size <= 5 * 1024 * 1024;
    }),
  course: Yup.string()
    .required("Course is required")
    .min(2, "Course must be at least 2 characters")
    .max(100, "Course must not exceed 100 characters")
    .trim(),
  coursetype: Yup.string()
    .required("Course type is required")
    .min(2, "Course type must be at least 2 characters")
    .max(50, "Course type must not exceed 50 characters")
    .trim(),
  coursetitle: Yup.string()
    .required("Course title is required")
    .min(2, "Course title must be at least 2 characters")
    .max(200, "Course title must not exceed 200 characters")
    .trim(),
  coursedescription: Yup.string()
    .required("Course description is required")
    .min(10, "Course description must be at least 10 characters")
    .max(1000, "Course description must not exceed 1000 characters")
    .trim(),
});

export default function PopularCourses() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("popularcourses");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`popularcourses/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("course", values.course);
      formData.append("coursetype", values.coursetype);
      formData.append("coursetitle", values.coursetitle);
      formData.append("coursedescription", values.coursedescription);

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      } else if (values.imageid) {
        formData.append("courseimageid", values.imageid);
      }

      await patchData(`popularcourses/${editItem.id}`, formData);
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("course", values.course);
      formData.append("coursetype", values.coursetype);
      formData.append("coursetitle", values.coursetitle);
      formData.append("coursedescription", values.coursedescription);

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      }

      await post("popularcourses", formData, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  // Function to strip HTML tags and limit to one line
  const stripHtmlAndLimit = (html, maxLength = 80) => {
    if (!html) return "";
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    const text = tempDiv.textContent || tempDiv.innerText || "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const formFields = [
    { name: "course", label: "Course", type: "text" },
    { name: "coursetype", label: "Course Type", type: "text" },
    { name: "coursetitle", label: "Course Title", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Popular Courses
          </h3>
          <p className="text-sm text-gray-600">
            Upload an image and enter course details for popular courses.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: editItem?.courseimageid?.id || "",
                imageUrl: editItem?.courseimageid?.imageurl || "",
                course: editItem?.course || "",
                coursetype: editItem?.coursetype || "",
                coursetitle: editItem?.coursetitle || "",
                coursedescription: editItem?.coursedescription || "",
              }}
              validationSchema={validationSchema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Course Image *
                    </label>
                    <label
                      htmlFor="course-image"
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
                      id="course-image"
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
                      Course Description *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.coursedescription}
                      onBlur={(newContent) =>
                        setFieldValue("coursedescription", newContent)
                      }
                    />
                    <ErrorMessage
                      name="coursedescription"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Creating..."
                        : "Create"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 mt-6">
                    {data.map((item) => (
                      <div
                        key={item.id}
                        className="border border-gray-200 group relative overflow-clip 
                          w-full rounded-lg font-semibold shadow-md p-4"
                      >
                        <div className="flex gap-4 items-center">
                          <div className="w-1/6">
                            <img
                              src={item.courseimageid?.imageurl}
                              alt={item.course}
                              className="w-full h-16 object-cover rounded-md"
                            />
                          </div>
                          <div className="w-5/6 flex flex-col gap-1">
                            <div className="flex items-center gap-3">
                              <h3 className="text-base font-bold text-gray-800">
                                {item.course}
                              </h3>
                              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                {item.coursetype}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 truncate">
                              {stripHtmlAndLimit(item.coursedescription, 60)}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded shadow-md border text-sm"
                          >
                            <MdDelete />
                          </button>

                          <button
                            onClick={() => setEditItem(item)}
                            className="h-8 w-14 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded shadow-md border text-xs"
                          >
                            Edit
                          </button>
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
