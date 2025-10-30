import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import usePostData from "../../../lib/PostData";
import useGetData from "../../../lib/GetDatas";
import { BsImages, BsArrowLeft } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const schema = Yup.object().shape({
  course: Yup.string().required("Course name is required"),
  coursetype: Yup.string().required("Course type is required"),
  coursetitle: Yup.string().required("Course title is required"),
  coursedescription: Yup.string().required("Course description is required"),
});

const AddPopularCourse = () => {
  const { post, load } = usePostData();
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);
  const navigate = useNavigate();

  const availableImages =
    imagesData && Array.isArray(imagesData) ? imagesData : [];

  const handleNewImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, etc.)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const uploadRes = await post("fileupload/upload", formData);
      const imageId =
        uploadRes?.data?._id ||
        uploadRes?.data?.id ||
        uploadRes?.data?.data?._id ||
        uploadRes?.data?.data?.id;

      if (imageId) {
        toast.success("Image uploaded successfully!");
        await refetchImages();
        setSelectedImageId(imageId);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Image upload failed!");
    } finally {
      setUploadingNewImage(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (!selectedImageId) {
        toast.error("Please select or upload a course image");
        return;
      }

      const payload = {
        course: values.course,
        coursetype: values.coursetype,
        coursetitle: values.coursetitle,
        coursedescription: values.coursedescription,
        courseimageid: selectedImageId,
      };

      await post("popularcourses", payload);

      toast.success("Course added successfully!");
      resetForm();
      setSelectedImageId(null);
      navigate("/courses");
    } catch (error) {
      console.error("Course submission failed:", error);
      toast.error("Failed to add course!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate("/courses")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors bg-white rounded-lg shadow-sm border border-gray-200 px-4 py-2 hover:shadow-md"
            >
              <BsArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Courses</span>
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Add New Course
            </h1>
            <p className="text-gray-600">
              Create a new popular course for your institution
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <Formik
              initialValues={{
                course: "",
                coursetype: "",
                coursetitle: "",
                coursedescription: "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Course Name */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Course Name *
                      </label>
                      <Field
                        name="course"
                        type="text"
                        placeholder="e.g., Computer Science, Business Administration"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                      />
                      <ErrorMessage
                        name="course"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>

                    {/* Course Type */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Course Type *
                      </label>
                      <Field
                        name="coursetype"
                        as="select"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white"
                      >
                        <option value="">Select Course Type</option>
                        <option value="Technical">Technical</option>
                        <option value="General">General</option>
                        <option value="Professional">Professional</option>
                        <option value="Vocational">Vocational</option>
                      </Field>
                      <ErrorMessage
                        name="coursetype"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>

                  {/* Course Title */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Title *
                    </label>
                    <Field
                      name="coursetitle"
                      type="text"
                      placeholder="e.g., Bachelor of Computer Science, MBA Program"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                    />
                    <ErrorMessage
                      name="coursetitle"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  {/* Course Description */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Description *
                    </label>
                    <Field
                      name="coursedescription"
                      as="textarea"
                      rows="6"
                      placeholder="Provide a comprehensive description of the course, including key features, learning outcomes, and benefits..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400 resize-vertical"
                    />
                    <ErrorMessage
                      name="coursedescription"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  {/* Course Image Section */}
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Image *
                    </label>

                    {/* Selected Image */}
                    {selectedImageId ? (
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 border border-green-300 bg-green-50 rounded-lg">
                          <p className="text-sm text-green-700">
                            Selected Image ID: {selectedImageId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedImageId(null)}
                          className="text-red-600 hover:text-red-700 font-medium text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm mb-2">
                        Select from available images or upload a new one
                      </p>
                    )}

                    {/* Available Images */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-64 overflow-y-auto p-2 border border-gray-200 rounded-lg bg-gray-50">
                      {availableImages.map((img) => (
                        <div
                          key={img.id}
                          onClick={() => setSelectedImageId(img.id)}
                          className={`relative cursor-pointer border-2 rounded-lg overflow-hidden transition ${
                            selectedImageId === img.id
                              ? "border-red-500 ring-2 ring-red-300"
                              : "border-gray-200 hover:border-gray-400"
                          }`}
                        >
                          <img
                            src={img.imageurl}
                            alt="Course"
                            className="w-full h-24 object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Upload New Image */}
                    <div className="mt-4">
                      <label className="text-sm text-gray-700 font-medium mb-2 block">
                        Or Upload New Image
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleNewImageUpload}
                        disabled={uploadingNewImage}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="flex gap-4 pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      disabled={load || isSubmitting}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3.5 px-8 rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isSubmitting || load ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Creating Course...
                        </>
                      ) : (
                        "Create Course"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate("/courses")}
                      className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3.5 px-8 rounded-xl shadow-md"
                    >
                      Cancel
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
};

export default AddPopularCourse;
