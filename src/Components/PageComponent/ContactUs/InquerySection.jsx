import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import {
  MdDelete,
  MdPerson,
  MdEmail,
  MdSubject,
  MdMessage,
  MdCalendarToday,
  MdReply,
  MdVisibility,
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
  const { deleteData, loading: deleting } = useDeleteData();

  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // "list" or "detail"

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

  const handleViewDetails = (inquiry) => {
    setSelectedInquiry(inquiry);
    setViewMode("detail");
  };

  const handleBackToList = () => {
    setSelectedInquiry(null);
    setViewMode("list");
  };

  const handleReply = (email) => {
    window.open(`mailto:${email}`, "_blank");
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Inquiry Management
          </h3>
          <p className="text-sm text-gray-600">
            View and manage customer inquiries submitted through the website.
          </p>

          {/* Statistics */}
          {inquiriesData.length > 0 && (
            <div className="mt-6 space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xl font-bold text-blue-600">
                  {inquiriesData.length}
                </p>
                <p className="text-xs text-blue-700">Total Inquiries</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-xl font-bold text-green-600">
                  {new Set(inquiriesData.map((inq) => inq.email)).size}
                </p>
                <p className="text-xs text-green-700">Unique Contacts</p>
              </div>
            </div>
          )}
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {/* Detail View */}
            {viewMode === "detail" && selectedInquiry ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    Inquiry Details
                  </h3>
                  <button
                    onClick={handleBackToList}
                    className="bg-gray-500 hover:bg-gray-600 transition text-white text-sm font-semibold py-2 px-4 rounded-full"
                  >
                    Back to List
                  </button>
                </div>

                <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 space-y-6">
                  {/* Header with Name and Email */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <MdPerson className="text-red-600" size={24} />
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Name
                          </label>
                          <h4 className="text-2xl font-bold text-gray-800">
                            {selectedInquiry.name}
                          </h4>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdEmail className="text-red-600" size={20} />
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Email
                          </label>
                          <a
                            href={`mailto:${selectedInquiry.email}`}
                            className="text-lg text-gray-700 hover:text-red-600 transition-colors"
                          >
                            {selectedInquiry.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-500">
                      <MdCalendarToday size={16} />
                      <span className="text-sm">
                        {formatDate(
                          selectedInquiry.createdAt || selectedInquiry.updatedAt
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <MdSubject className="text-red-600" size={20} />
                      <label className="text-lg font-semibold text-gray-700">
                        Subject
                      </label>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-md p-4 ml-2">
                      <p className="text-gray-800 font-medium text-lg">
                        {selectedInquiry.subject}
                      </p>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <MdMessage className="text-red-600" size={20} />
                      <label className="text-lg font-semibold text-gray-700">
                        Message
                      </label>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-md p-4 ml-2">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                        {selectedInquiry.message}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleReply(selectedInquiry.email)}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                    >
                      <MdReply size={16} />
                      Reply via Email
                    </button>

                    <button
                      onClick={() => handleDelete(selectedInquiry.id)}
                      disabled={deleting}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full disabled:bg-gray-400"
                    >
                      <MdDelete size={16} />
                      {deleting ? "Deleting..." : "Delete Inquiry"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* List View */
              <>
                {/* Inquiries List */}
                <div className="grid grid-cols-1 gap-4">
                  {inquiriesData.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="bg-gray-50 group relative overflow-hidden rounded-lg border border-gray-200 p-5 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <MdPerson className="text-red-600" size={20} />
                            <h4 className="text-lg font-bold text-gray-800">
                              {inquiry.name}
                            </h4>
                          </div>

                          <div className="flex items-center gap-3">
                            <MdEmail className="text-red-600" size={16} />
                            <a
                              href={`mailto:${inquiry.email}`}
                              className="text-gray-600 hover:text-red-600 transition-colors"
                            >
                              {inquiry.email}
                            </a>
                          </div>

                          <div className="flex items-center gap-3">
                            <MdSubject className="text-red-600" size={16} />
                            <p className="text-gray-700 font-medium">
                              {inquiry.subject}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <MdCalendarToday size={14} />
                            <span>
                              {formatDate(
                                inquiry.createdAt || inquiry.updatedAt
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Preview of message */}
                        <div className="md:w-1/3">
                          <p className="text-gray-600 text-sm line-clamp-3">
                            {inquiry.message}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => handleViewDetails(inquiry)}
                          className="h-8 w-8 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors"
                          title="View Details"
                        >
                          <MdVisibility size={16} />
                        </button>

                        <button
                          onClick={() => handleReply(inquiry.email)}
                          className="h-8 w-8 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center rounded shadow transition-colors"
                          title="Reply"
                        >
                          <MdReply size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(inquiry.id)}
                          disabled={deleting}
                          className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors disabled:bg-gray-400"
                          title="Delete"
                        >
                          <MdDelete size={16} />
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
                      No customer inquiries have been submitted yet. Inquiries
                      from the contact form will appear here.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
