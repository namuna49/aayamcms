import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import useUploadFile from "../../../lib/UploadFile";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  course: Yup.string().required("Course name is required"),
  coursetype: Yup.string().required("Course type is required"),
  coursetitle: Yup.string().required("Course title is required"),
  coursedescription: Yup.string().required("Course description is required"),
});

const EditPopularCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useGetData(`popularcourses/${id}`);
  const { patch } = usePatchData();
  const { upload } = useUploadFile();
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (data && data.courseimageid) {
      setPreview(data.courseimageid);
    }
  }, [data]);

  if (loading)
    return <p className="text-center text-gray-500 py-10">Loading course...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-10">Error loading course!</p>
    );
  if (!data)
    return <p className="text-center text-gray-500 py-10">No data found.</p>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          ✏️ Edit Popular Course
        </h2>

        <Formik
          initialValues={{
            course: data.course || "",
            coursetype: data.coursetype || "",
            coursetitle: data.coursetitle || "",
            coursedescription: data.coursedescription || "",
            courseimageid: data.courseimageid || "",
          }}
          validationSchema={schema}
          enableReinitialize
          onSubmit={async (values, { setSubmitting }) => {
            try {
              let imageId = values.courseimageid;

              // If user selected a new file, upload it
              if (values.courseimageid instanceof File) {
                const uploadRes = await upload(values.courseimageid);
                imageId = uploadRes;
              }

              const payload = {
                course: values.course,
                coursetype: values.coursetype,
                coursetitle: values.coursetitle,
                coursedescription: values.coursedescription,
                courseimageid: imageId,
              };

              await patch(`popularcourses/${id}`, payload);
              toast.success("Course updated successfully!");
              navigate("/courses");
            } catch (err) {
              console.error(err);
              toast.error("Failed to update course!");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ setFieldValue, isSubmitting }) => (
            <Form className="space-y-6">
              {/* Course */}
              <div>
                <label className="block font-medium text-gray-700">
                  Course
                </label>
                <Field
                  name="course"
                  type="text"
                  placeholder="Enter course name"
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
                <ErrorMessage
                  name="course"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              {/* Course Type */}
              <div>
                <label className="block font-medium text-gray-700">
                  Course Type
                </label>
                <Field
                  name="coursetype"
                  as="select"
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Type</option>
                  <option value="Online">General</option>
                  <option value="Offline">Technical</option>
                </Field>
                <ErrorMessage
                  name="coursetype"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700">
                  Course Title
                </label>
                <Field
                  name="coursetitle"
                  type="text"
                  placeholder="Enter course title"
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
                <ErrorMessage
                  name="coursetitle"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block font-medium text-gray-700">
                  Course Description
                </label>
                <Field
                  name="coursedescription"
                  as="textarea"
                  rows="5"
                  placeholder="Write a short description..."
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
                <ErrorMessage
                  name="coursedescription"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700">
                  Change Image
                </label>
                <div className="flex items-center gap-3 mt-2">
                  <label
                    htmlFor="courseimageid"
                    className="cursor-pointer flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700 transition-all"
                  >
                    <BsImages size={20} />
                    <span>Choose Image</span>
                  </label>
                  <input
                    id="courseimageid"
                    name="courseimageid"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files[0];
                      if (file) {
                        setFieldValue("courseimageid", file);
                        setPreview(URL.createObjectURL(file));
                      }
                    }}
                  />
                </div>

                {preview && (
                  <div className="mt-3">
                    <img
                      src={preview}
                      alt="Preview"
                      className="h-32 w-32 object-cover rounded-lg border border-gray-200 shadow"
                    />
                  </div>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all text-white font-semibold py-2.5 px-6 rounded-full shadow-md"
                >
                  {isSubmitting ? "Updating..." : "Update"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditPopularCourse;
