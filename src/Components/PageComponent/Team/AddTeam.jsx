import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { BsImages, BsArrowLeft } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import usePostData from "../../../lib/PostData";

const TeamSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  facebooklink: Yup.string().url("Must be a valid URL").nullable(),
  instagramlink: Yup.string().url("Must be a valid URL").nullable(),
  linkedinlink: Yup.string().url("Must be a valid URL").nullable(),
  image: Yup.mixed().required("Profile image is required"),
});

export default function AddTeam() {
  const { post, load: postLoading } = usePostData();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      setFieldValue("image", file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const formData = new FormData();

      // Append all text fields
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("description", values.description);
      formData.append("facebooklink", values.facebooklink || "");
      formData.append("instagramlink", values.instagramlink || "");
      formData.append("linkedinlink", values.linkedinlink || "");

      // Handle image
      if (imageFile) {
        formData.append("image", imageFile);
      } else {
        toast.error("Please select a profile image");
        return;
      }

      await post("aboutusteams", formData);
      toast.success("Team member created successfully!");

      // Reset form and navigate
      resetForm();
      setImagePreview(null);
      setImageFile(null);
      navigate("/team");
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Create failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate("/team")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors bg-white rounded-lg shadow-sm border border-gray-200 px-4 py-2 hover:shadow-md"
            >
              <BsArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Team</span>
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Add New Team Member
            </h1>
            <p className="text-gray-600">
              Create a new team member profile with photo and social links
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <Formik
              initialValues={{
                name: "",
                position: "",
                description: "",
                facebooklink: "",
                instagramlink: "",
                linkedinlink: "",
                image: null,
              }}
              validationSchema={TeamSchema}
              onSubmit={handleSubmit}
            >
              {({ setFieldValue, isSubmitting }) => (
                <Form className="space-y-8">
                  {/* Image Upload */}
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-gray-900">
                      Profile Image *
                    </label>

                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 transition-all duration-200 hover:border-red-400 bg-gray-50/50">
                      <div className="text-center">
                        {imagePreview ? (
                          <div className="space-y-4">
                            <div className="flex justify-center">
                              <img
                                src={imagePreview}
                                alt="Preview"
                                className="h-48 w-48 object-cover rounded-xl shadow-md border border-gray-200"
                              />
                            </div>
                            <div className="flex gap-3 justify-center">
                              <label
                                htmlFor="team-image"
                                className="cursor-pointer flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-red-700 transition-all font-medium"
                              >
                                <BsImages className="w-4 h-4" />
                                <span>Change Image</span>
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setImagePreview(null);
                                  setImageFile(null);
                                  setFieldValue("image", null);
                                }}
                                className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2.5 rounded-xl shadow hover:bg-gray-600 transition-all font-medium"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex justify-center">
                              <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center">
                                <BsImages className="w-8 h-8 text-red-600" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-gray-600 font-medium">
                                Upload profile image
                              </p>
                              <p className="text-sm text-gray-500">
                                PNG, JPG, JPEG up to 10MB
                              </p>
                            </div>
                            <label
                              htmlFor="team-image"
                              className="cursor-pointer inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-red-700 transition-all font-medium"
                            >
                              <BsImages className="w-4 h-4" />
                              <span>Choose Image</span>
                            </label>
                          </div>
                        )}

                        <input
                          id="team-image"
                          name="image"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageChange(e, setFieldValue)}
                        />
                      </div>
                    </div>
                    <ErrorMessage
                      name="image"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Full Name *
                      </label>
                      <Field
                        name="name"
                        type="text"
                        placeholder="Enter full name"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>

                    {/* Position */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Position *
                      </label>
                      <Field
                        name="position"
                        type="text"
                        placeholder="Enter position title"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                      />
                      <ErrorMessage
                        name="position"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Describe the team member's role, expertise, and background..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400 resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  {/* Social Links */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Social Links (Optional)
                    </h3>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Facebook
                        </label>
                        <Field
                          name="facebooklink"
                          type="url"
                          placeholder="https://facebook.com/username"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                        <ErrorMessage
                          name="facebooklink"
                          component="div"
                          className="text-red-600 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Instagram
                        </label>
                        <Field
                          name="instagramlink"
                          type="url"
                          placeholder="https://instagram.com/username"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                        <ErrorMessage
                          name="instagramlink"
                          component="div"
                          className="text-red-600 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          LinkedIn
                        </label>
                        <Field
                          name="linkedinlink"
                          type="url"
                          placeholder="https://linkedin.com/in/username"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                        <ErrorMessage
                          name="linkedinlink"
                          component="div"
                          className="text-red-600 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all text-white font-semibold py-3.5 px-8 rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Creating Team Member...
                        </>
                      ) : (
                        "Create Team Member"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate("/team")}
                      className="bg-gray-500 hover:bg-gray-600 transition-all text-white font-semibold py-3.5 px-8 rounded-xl shadow-md"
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
}
