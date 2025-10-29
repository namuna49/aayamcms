import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import { BsImages } from "react-icons/bs";
import axios from "axios";

const schema = Yup.object().shape({
  imageid: Yup.mixed().required("Image is required"),
  title: Yup.string().required("Title is required"),
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  contactnumber: Yup.string().required("Contact number is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  dateandtime: Yup.string().required("Date and time is required"),
});

export default function EligibilityContactDepartment() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilitycontactinfo"
  );
  const { patchData, load: patchLoading } = usePatchData();
  const { post, load: postLoading } = usePostData();

  const [showForm, setShowForm] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactItem = data && data.length > 0 ? data[0] : null;

  const getImageUrl = (imageData) => {
    if (!imageData) return null;

    if (typeof imageData === "object") {
      return imageData.url || imageData.imageurl || null;
    }

    if (typeof imageData === "string") {
      if (imageData.startsWith("http")) {
        return imageData;
      }
      return `https://sitebackend.aayamglobal.com/files/${imageData}`;
    }

    return null;
  };

  const handleFileUpload = async (file, setFieldValue) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadLoading(true);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target.result);
    };
    reader.readAsDataURL(file);

    try {
      // Upload to server
      const formData = new FormData();
      formData.append("images", file);

      const response = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploaded = response.data.fileupload;

      if (uploaded && uploaded.id) {
        setFieldValue("imageid", uploaded.id);
        toast.success("Image uploaded successfully!");
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Image upload failed!");
      setPreviewImage(null);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (contactItem && !isCreating) {
        // Update existing
        await patchData(`eligibilitycontactinfo/${contactItem.id}`, values);
        toast.success("Contact department updated successfully!");
      } else {
        // Create new
        await post("eligibilitycontactinfo", values);
        toast.success("Contact department created successfully!");
        setIsCreating(false);
      }

      setShowForm(false);
      setPreviewImage(null);
      resetForm();
      refetch();
    } catch (err) {
      toast.error(
        contactItem && !isCreating ? "Update failed!" : "Create failed!"
      );
      console.error("Submit error:", err);
    }
  };

  const handleCreateNew = () => {
    setIsCreating(true);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setPreviewImage(null);
    setIsCreating(false);
  };

  const formFields = [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Enter department title",
    },
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter contact person name",
    },
    {
      name: "position",
      label: "Position",
      type: "text",
      placeholder: "Enter position",
    },
    {
      name: "contactnumber",
      label: "Contact Number",
      type: "text",
      placeholder: "Enter contact number",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter email address",
    },
    {
      name: "dateandtime",
      label: "Date and Time",
      type: "text",
      placeholder: "Enter date and time availability",
    },
  ];

  const initialValues = {
    imageid: contactItem?.imageid || "",
    title: contactItem?.title || "",
    name: contactItem?.name || "",
    position: contactItem?.position || "",
    contactnumber: contactItem?.contactnumber || "",
    email: contactItem?.email || "",
    dateandtime: contactItem?.dateandtime || "",
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Department
          </h3>
          <p className="text-sm text-gray-600">
            {contactItem
              ? "Update department contact information with image, title, and contact details."
              : "Create department contact information with image, title, and contact details."}
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {showForm ? (
              <Formik
                enableReinitialize
                initialValues={initialValues}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ values, setFieldValue, handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Image Upload Section */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Department Image *
                      </label>

                      {/* Image Preview & Upload Area */}
                      <label
                        htmlFor="department-image"
                        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer transition ${
                          uploadLoading
                            ? "border-yellow-400 bg-yellow-50"
                            : "border-gray-300 hover:border-[#166a63] bg-gray-50"
                        }`}
                      >
                        {uploadLoading ? (
                          <div className="flex flex-col items-center gap-2">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#166a63]"></div>
                            <span className="text-sm text-gray-600">
                              Uploading image...
                            </span>
                          </div>
                        ) : previewImage ? (
                          <div className="flex flex-col items-center gap-4">
                            <img
                              src={previewImage}
                              alt="preview"
                              className="w-48 h-48 object-cover rounded-lg shadow-md"
                            />
                            <span className="text-[#166a63] font-medium">
                              Change Image
                            </span>
                          </div>
                        ) : contactItem && getImageUrl(contactItem.imageid) ? (
                          <div className="flex flex-col items-center gap-4">
                            <img
                              src={getImageUrl(contactItem.imageid)}
                              alt="current"
                              className="w-48 h-48 object-cover rounded-lg shadow-md"
                            />
                            <span className="text-[#166a63] font-medium">
                              Change Image
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-gray-400">
                            <BsImages className="text-5xl" />
                            <span className="text-sm">
                              Upload Department Image
                            </span>
                            <span className="text-xs text-gray-500">
                              Click to select an image
                            </span>
                          </div>
                        )}
                      </label>

                      {/* File Input */}
                      <input
                        id="department-image"
                        name="department-image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            handleFileUpload(file, setFieldValue);
                          }
                          e.target.value = "";
                        }}
                        disabled={uploadLoading}
                      />

                      {/* URL Input Fallback */}
                      <div className="mt-2">
                        <label className="text-sm text-gray-600 mb-1 block">
                          Or enter image URL:
                        </label>
                        <input
                          name="imageid"
                          type="text"
                          placeholder="Enter image URL"
                          className="w-full border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-[#166a63] focus:ring-1 focus:ring-[#166a63] transition-colors"
                          onChange={(e) => {
                            setFieldValue("imageid", e.target.value);
                            setPreviewImage(e.target.value);
                          }}
                          value={values.imageid || ""}
                        />
                      </div>

                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* Other Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {formFields.map((field, i) => (
                        <div key={i} className="flex flex-col gap-1">
                          <label className="text-sm capitalize font-medium text-gray-700">
                            {field.label} *
                          </label>
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-[#166a63] focus:ring-1 focus:ring-[#166a63] transition-colors"
                          />
                          <ErrorMessage
                            name={field.name}
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="submit"
                        disabled={patchLoading || postLoading || uploadLoading}
                        className="bg-red-700 hover:bg-red-600 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading || postLoading
                          ? "Saving..."
                          : contactItem && !isCreating
                          ? "Update Contact Department"
                          : "Create Contact Department"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            ) : contactItem ? (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      {getImageUrl(contactItem.imageid) ? (
                        <img
                          src={getImageUrl(contactItem.imageid)}
                          alt={contactItem.title}
                          className="w-48 h-48 object-cover rounded-lg shadow-md"
                          onError={(e) => {
                            e.target.style.display = "none";
                            e.target.nextSibling.style.display = "flex";
                          }}
                        />
                      ) : (
                        <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                          <BsImages className="text-gray-400 text-4xl" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Department Title
                        </label>
                        <h4 className="text-xl font-bold text-gray-800 mt-1">
                          {contactItem.title}
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Contact Person
                          </label>
                          <p className="text-gray-700 mt-1">
                            {contactItem.name}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Position
                          </label>
                          <p className="text-gray-700 mt-1">
                            {contactItem.position}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Contact Number
                          </label>
                          <p className="text-gray-700 mt-1">
                            {contactItem.contactnumber}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Email
                          </label>
                          <a
                            href={`mailto:${contactItem.email}`}
                            className="text-red-600 hover:underline mt-1 block"
                          >
                            {contactItem.email}
                          </a>
                        </div>

                        <div className="col-span-2">
                          <label className="text-sm font-medium text-gray-500">
                            Availability
                          </label>
                          <p className="text-gray-700 mt-1">
                            {contactItem.dateandtime}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-red-700 hover:bg-red-600 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                  >
                    Update Contact Department
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
                  <p className="text-gray-500 mb-2">
                    No contact department found.
                  </p>
                  <p className="text-sm text-gray-400">
                    Click the button below to create new contact department
                    information.
                  </p>
                </div>

                <button
                  onClick={handleCreateNew}
                  className="bg-[#721119] hover:bg-[#900404] transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Create Contact Department
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
