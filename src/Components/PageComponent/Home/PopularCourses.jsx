import React, { useRef } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import JoditEditor from "jodit-react";
import usePatchData from "../../../lib/PatchData";
import useGetData from "../../../lib/GetDatas";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  imageid: Yup.mixed()
    .required("Image is required")
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return false;
      if (typeof value === "number") return true; // existing image ID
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
  const { loading, error, data } = useGetData(`popularcourses`);
  const { patchData, loading: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error....</p>;

  const courseData = data?.[0] || {};

  return (
    <div className="w-full mt-10">
      <div className="flex justify-between w-11/12 mx-auto gap-10">
        <div>
          <h3 className="text-xl font-semibold border-b-2 w-fit border-red-600 mb-2">
            Popular Courses
          </h3>
          <p className="text-sm text-gray-600">
            Upload an image and update the course details below.
          </p>
        </div>

        <div className="w-2/3">
          <div className="w-full flex flex-col gap-12 bg-white rounded-xl shadow-xl p-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: courseData?.courseimageid?.id || "", // use backend key
                imageUrl: courseData?.courseimageid?.imageurl || "",
                course: courseData?.course || "",
                coursetype: courseData?.coursetype || "",
                coursetitle: courseData?.coursetitle || "",
                coursedescription: courseData?.coursedescription || "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values) => {
                try {
                  const itemId = courseData?.id;
                  if (!itemId) {
                    toast.error("No course found to update");
                    return;
                  }

                  const formData = new FormData();
                  formData.append("course", values.course);
                  formData.append("coursetype", values.coursetype);
                  formData.append("coursetitle", values.coursetitle);
                  formData.append(
                    "coursedescription",
                    values.coursedescription
                  );

                  // Handle image
                  if (values.imageid instanceof File) {
                    formData.append("image", values.imageid); // new file upload
                  } else if (values.imageid) {
                    formData.append("courseimageid", values.imageid); // existing ID
                  }

                  await patchData(`popularcourses/${itemId}`, formData);
                  toast.success("Course updated successfully!");
                } catch (err) {
                  console.error("Patch Error:", err);
                  toast.error("Something went wrong. Please try again.");
                }
              }}
            >
              {({ handleSubmit, setFieldValue, values }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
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

                  {/* Course Fields */}
                  {["course", "coursetype", "coursetitle"].map((field) => (
                    <div key={field} className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        {field.charAt(0).toUpperCase() + field.slice(1)} *
                      </label>
                      <Field
                        name={field}
                        type="text"
                        placeholder={`Enter ${field}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name={field}
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  ))}

                  {/* Course Description */}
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

                  <div>
                    <button
                      type="submit"
                      disabled={patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {patchLoading ? "Updating..." : "Save Course"}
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
