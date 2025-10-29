import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { BsImages } from "react-icons/bs";
import usePatchData from "../../../lib/PatchData";
import { MdClose } from "react-icons/md"; // Fixed import

const TeamSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  facebooklink: Yup.string().url("Must be a valid URL").nullable(),
  instagramlink: Yup.string().url("Must be a valid URL").nullable(),
  linkedinlink: Yup.string().url("Must be a valid URL").nullable(),
});

export default function EditTeamForm({ member, onClose, onUpdate }) {
  const { patch, load: patchLoading } = usePatchData(); // Fixed: use 'patch' not 'patchData'
  const [imagePreview, setImagePreview] = useState(
    member.imageid?.imageurl || null
  );
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      setFieldValue("image", file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("description", values.description);
      formData.append("facebooklink", values.facebooklink || "");
      formData.append("instagramlink", values.instagramlink || "");
      formData.append("linkedinlink", values.linkedinlink || "");

      if (imageFile) {
        formData.append("image", imageFile);
      }

      // Fixed: use 'patch' function and correct URL format
      await patch("aboutusteams", member.id, formData); // Removed backticks, use parameters
      toast.success("Team member updated successfully!");
      onUpdate();
      onClose();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Edit Team Member
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <MdClose size={24} /> {/* Fixed icon */}
          </button>
        </div>

        <div className="p-6">
          <Formik
            initialValues={{
              name: member.name || "",
              position: member.position || "",
              description: member.description || "",
              facebooklink: member.facebooklink || "",
              instagramlink: member.instagramlink || "",
              linkedinlink: member.linkedinlink || "",
              image: member.imageid || null,
            }}
            validationSchema={TeamSchema}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue, isSubmitting }) => (
              <Form className="space-y-6">
                {/* Image Upload */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-900">
                    Profile Image
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-red-400 transition-colors">
                    {imagePreview ? (
                      <div className="space-y-3">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-32 h-32 object-cover rounded-lg mx-auto border border-gray-200"
                        />
                        <label className="cursor-pointer inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                          <BsImages className="w-4 h-4" />
                          Change Image
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, setFieldValue)
                            }
                            className="hidden"
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="w-20 h-20 bg-red-100 rounded-lg flex items-center justify-center mx-auto">
                          <BsImages className="w-8 h-8 text-red-600" />
                        </div>
                        <label className="cursor-pointer inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                          <BsImages className="w-4 h-4" />
                          Upload New Image
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageChange(e, setFieldValue)
                            }
                            className="hidden"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Name *
                    </label>
                    <Field
                      name="name"
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-600 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Position *
                    </label>
                    <Field
                      name="position"
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                    <ErrorMessage
                      name="position"
                      component="div"
                      className="text-red-600 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-600 text-sm"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || patchLoading}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting || patchLoading
                      ? "Updating..."
                      : "Update Team Member"}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2.5 rounded-lg transition-colors"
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
  );
}
