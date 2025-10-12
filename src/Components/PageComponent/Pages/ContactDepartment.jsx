import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { BsImages } from "react-icons/bs";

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

export default function ContactDepartment() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilitycontactinfo"
  );
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactItem = data && data.length > 0 ? data[0] : null;

  const getImageUrl = (item) => {
    if (!item || !item.imageid) return null;
    if (typeof item.imageid === "object" && item.imageid.url) {
      return item.imageid.url;
    }
    return item.imageid;
  };

  const handleUpdate = async (values) => {
    try {
      if (!contactItem) {
        toast.error("No contact department found to update!");
        return;
      }

      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("contactnumber", values.contactnumber);
      formData.append("email", values.email);
      formData.append("dateandtime", values.dateandtime);
      if (values.imageid instanceof File) {
        formData.append("imageid", values.imageid);
      }

      await patchData(`eligibilitycontactinfo/${contactItem.id}`, formData);
      toast.success("Contact department updated successfully!");
      setShowUpdateForm(false);
      setPreviewImage(null);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Department
          </h3>
          <p className="text-sm text-gray-600">
            Update department contact information with image, title, and contact
            details.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!contactItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No contact department found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial contact department entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  imageid: contactItem?.imageid || "",
                  title: contactItem?.title || "",
                  name: contactItem?.name || "",
                  position: contactItem?.position || "",
                  contactnumber: contactItem?.contactnumber || "",
                  email: contactItem?.email || "",
                  dateandtime: contactItem?.dateandtime || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue, handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Department Image *
                      </label>
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                        {previewImage || getImageUrl(contactItem) ? (
                          <img
                            src={previewImage || getImageUrl(contactItem)}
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
                              setPreviewImage(URL.createObjectURL(file));
                            }
                          }}
                          className="hidden"
                          id="department-image"
                        />
                        <label
                          htmlFor="department-image"
                          className="text-gray-500 cursor-pointer"
                        >
                          {previewImage || getImageUrl(contactItem)
                            ? "Change Image"
                            : "Upload Image"}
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
                        placeholder="Enter department title"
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
                        Name *
                      </label>
                      <Field
                        name="name"
                        type="text"
                        placeholder="Enter contact person name"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Position *
                      </label>
                      <Field
                        name="position"
                        type="text"
                        placeholder="Enter position"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="position"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Contact Number *
                      </label>
                      <Field
                        name="contactnumber"
                        type="text"
                        placeholder="Enter contact number"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="contactnumber"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <Field
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Date and Time *
                      </label>
                      <Field
                        name="dateandtime"
                        type="text"
                        placeholder="Enter date and time availability"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="dateandtime"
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
                        {patchLoading
                          ? "Updating..."
                          : "Update Contact Department"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowUpdateForm(false);
                          setPreviewImage(null);
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            ) : (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      {getImageUrl(contactItem) ? (
                        <img
                          src={getImageUrl(contactItem)}
                          alt={contactItem.title}
                          className="w-48 h-48 object-cover rounded-lg shadow-md"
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
                            className="text-blue-600 hover:underline mt-1 block"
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

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Contact Department
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
