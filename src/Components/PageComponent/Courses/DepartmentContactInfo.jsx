import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  name: yup.string().required("Name is required"),
  position: yup.string().required("Position is required"),
  contactnumber: yup.string().required("Contact number is required"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  dayandtime: yup.string().required("Day and time is required"),
  socialmedia: yup.string().required("Social media is required"),
});

export default function DepartmentContactInfo() {
  const { data, loading, error, refetch } = useGetData("departmentcontact");
  const { patchData, load: patchLoading } = usePatchData();

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Get the first department contact item (should be only one)
  const contactItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values) => {
    try {
      if (!contactItem) {
        toast.error("No department contact data found to update!");
        return;
      }

      await patchData(`departmentcontact/${contactItem.id}`, values);
      toast.success("Updated successfully!");
      setShowUpdateForm(false);
      refetch();
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
    { name: "name", label: "Name", type: "text" },
    { name: "position", label: "Position", type: "text" },
    { name: "contactnumber", label: "Contact Number", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "dayandtime", label: "Day and Time", type: "text" },
    { name: "socialmedia", label: "Social Media", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Department Contact Info
          </h3>
          <p className="text-sm text-gray-600">
            Update department contact information including title, subtitle,
            contact details, and availability.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!contactItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  No department contact data found.
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial department contact entry.
                </p>
              </div>
            ) : showUpdateForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  title: contactItem?.title || "",
                  subtitle: contactItem?.subtitle || "",
                  name: contactItem?.name || "",
                  position: contactItem?.position || "",
                  contactnumber: contactItem?.contactnumber || "",
                  email: contactItem?.email || "",
                  dayandtime: contactItem?.dayandtime || "",
                  socialmedia: contactItem?.socialmedia || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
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

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Contact Info"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowUpdateForm(false)}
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
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Title
                      </label>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        {contactItem.title}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Subtitle
                      </label>
                      <p className="text-red-600 font-medium mt-1">
                        {contactItem.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Contact Person
                        </label>
                        <p className="text-gray-700 mt-1">{contactItem.name}</p>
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
                        <p className="text-gray-700 mt-1">
                          {contactItem.email}
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Availability
                        </label>
                        <p className="text-gray-700 mt-1">
                          {contactItem.dayandtime}
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Social Media
                        </label>
                        <p className="text-gray-700 mt-1">
                          {contactItem.socialmedia}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowUpdateForm(true)}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Update Contact Info
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
