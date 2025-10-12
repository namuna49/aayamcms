import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import {
  MdDelete,
  MdPerson,
  MdEmail,
  MdSubject,
  MdMessage,
} from "react-icons/md";

const schema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required"),
});

export default function InquerySection() {
  const { data, loading, error, refetch } = useGetData("inquirysection");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const inquiriesData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`inquirysection/${id}`);
      toast.success("Inquiry deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editItem) {
        await patch("inquirysection", editItem.id, values);
        setEditItem(null);
        toast.success("Inquiry updated successfully!");
      } else {
        await post("inquirysection", values);
        toast.success("Inquiry created successfully!");
      }
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Inquiry Management
          </h3>
          <p className="text-sm text-gray-600">
            Manage customer inquiries with name, email, subject, and message.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                name: editItem ? editItem.name : "",
                email: editItem ? editItem.email : "",
                subject: editItem ? editItem.subject : "",
                message: editItem ? editItem.message : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Name *
                      </label>
                      <div className="relative">
                        <Field
                          name="name"
                          type="text"
                          placeholder="Enter full name"
                          className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full"
                        />
                        <MdPerson
                          className="absolute left-3 top-3 text-gray-400"
                          size={18}
                        />
                      </div>
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <div className="relative">
                        <Field
                          name="email"
                          type="email"
                          placeholder="Enter email address"
                          className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full"
                        />
                        <MdEmail
                          className="absolute left-3 top-3 text-gray-400"
                          size={18}
                        />
                      </div>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Subject *
                    </label>
                    <div className="relative">
                      <Field
                        name="subject"
                        type="text"
                        placeholder="Enter inquiry subject"
                        className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full"
                      />
                      <MdSubject
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                      />
                    </div>
                    <ErrorMessage
                      name="subject"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Message *
                    </label>
                    <div className="relative">
                      <Field
                        as="textarea"
                        name="message"
                        rows="6"
                        placeholder="Enter your message..."
                        className="border border-gray-300 px-4 py-2 pl-10 rounded-md outline-0 w-full resize-vertical"
                      />
                      <MdMessage
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                      />
                    </div>
                    <ErrorMessage
                      name="message"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Loading..."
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
                </Form>
              )}
            </Formik>

            {/* Inquiries List */}
            <div className="grid grid-cols-1 gap-6 mt-6">
              {inquiriesData.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="bg-gray-50 group relative overflow-hidden rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-4">
                    {/* Header with Name and Email */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          <MdPerson className="text-red-600" size={20} />
                          {inquiry.name}
                        </h4>
                        <a
                          href={`mailto:${inquiry.email}`}
                          className="text-gray-600 hover:text-red-600 transition-colors flex items-center gap-2 mt-1"
                        >
                          <MdEmail size={16} />
                          {inquiry.email}
                        </a>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(
                          inquiry.createdAt || inquiry.updatedAt
                        ).toLocaleDateString()}
                      </span>
                    </div>

                    {/* Subject */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MdSubject className="text-red-600" size={18} />
                        <h5 className="text-lg font-semibold text-gray-700">
                          Subject
                        </h5>
                      </div>
                      <p className="text-gray-800 font-medium ml-2">
                        {inquiry.subject}
                      </p>
                    </div>

                    {/* Message */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MdMessage className="text-red-600" size={18} />
                        <h5 className="text-lg font-semibold text-gray-700">
                          Message
                        </h5>
                      </div>
                      <div className="bg-white border border-gray-200 rounded-md p-4 ml-2">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                          {inquiry.message}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(inquiry.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>

                    <button
                      onClick={() => setEditItem(inquiry)}
                      className="h-8 w-16 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {inquiriesData.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-gray-400 text-6xl mb-4">📝</div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Inquiries Found
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  No inquiries have been submitted yet. Inquiries will appear
                  here once created.
                </p>
              </div>
            )}

            {/* Statistics */}
            {inquiriesData.length > 0 && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {inquiriesData.length}
                  </p>
                  <p className="text-sm text-blue-700">Total Inquiries</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {inquiriesData.filter((inq) => inq.email).length}
                  </p>
                  <p className="text-sm text-green-700">With Email</p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {new Set(inquiriesData.map((inq) => inq.email)).size}
                  </p>
                  <p className="text-sm text-purple-700">Unique Emails</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
