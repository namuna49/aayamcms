import React from "react";
import { MdReply, MdDelete } from "react-icons/md";
import { Mail, Calendar, User } from "lucide-react";

export default function InqueryView({ inquiry, onBack, onDelete, deleting }) {
  const handleReply = (email) => {
    window.open(`mailto:${email}`, "_blank");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4">
        <h3 className="text-2xl font-semibold text-gray-800">
          Inquiry Details
        </h3>
        <button
          onClick={onBack}
          className="text-sm font-medium bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          Back
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-2xl p-8 space-y-8">
        {/* User Info */}
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <User size={16} />
                <span>Name</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {inquiry.name}
              </h2>
            </div>

            <div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Mail size={16} />
                <span>Email</span>
              </div>
              <a
                href={`mailto:${inquiry.email}`}
                className="text-lg text-blue-600 font-medium hover:underline"
              >
                {inquiry.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Calendar size={16} />
            <span>{formatDate(inquiry.createdAt || inquiry.updatedAt)}</span>
          </div>
        </div>

        {/* Subject */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-1">Subject</h4>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-gray-800 font-medium text-lg">
              {inquiry.subject}
            </p>
          </div>
        </div>

        {/* Message */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-1">Message</h4>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-[15px]">
              {inquiry.message}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={() => handleReply(inquiry.email)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-lg shadow-sm"
          >
            <MdReply size={18} />
            Reply via Email
          </button>

          <button
            onClick={() => onDelete(inquiry.id)}
            disabled={deleting}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-lg disabled:bg-gray-400 shadow-sm"
          >
            <MdDelete size={18} />
            {deleting ? "Deleting..." : "Delete Inquiry"}
          </button>
        </div>
      </div>
    </div>
  );
}
