import React from "react";
import {
  MdPerson,
  MdEmail,
  MdSubject,
  MdMessage,
  MdCalendarToday,
  MdReply,
  MdDelete,
} from "react-icons/md";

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
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h3 className="text-xl font-bold text-gray-800">Inquiry Details</h3>
        <button
          onClick={onBack}
          className="bg-gray-500 hover:bg-gray-600 transition text-white text-sm font-semibold py-2 px-4 rounded-lg"
        >
          Back to Table
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 space-y-6">
        {/* Header with Name and Email */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <MdPerson className="text-blue-600" size={24} />
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Name
                </label>
                <h4 className="text-2xl font-bold text-gray-800">
                  {inquiry.name}
                </h4>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdEmail className="text-blue-600" size={20} />
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Email
                </label>
                <a
                  href={`mailto:${inquiry.email}`}
                  className="text-lg text-gray-700 hover:text-blue-600 transition-colors"
                >
                  {inquiry.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <MdCalendarToday size={16} />
            <span className="text-sm">
              {formatDate(inquiry.createdAt || inquiry.updatedAt)}
            </span>
          </div>
        </div>

        {/* Subject */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MdSubject className="text-blue-600" size={20} />
            <label className="text-lg font-semibold text-gray-700">
              Subject
            </label>
          </div>
          <div className="bg-white border border-gray-200 rounded-md p-4 ml-2">
            <p className="text-gray-800 font-medium text-lg">
              {inquiry.subject}
            </p>
          </div>
        </div>

        {/* Message */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MdMessage className="text-blue-600" size={20} />
            <label className="text-lg font-semibold text-gray-700">
              Message
            </label>
          </div>
          <div className="bg-white border border-gray-200 rounded-md p-4 ml-2">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
              {inquiry.message}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={() => handleReply(inquiry.email)}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-lg"
          >
            <MdReply size={16} />
            Reply via Email
          </button>

          <button
            onClick={() => onDelete(inquiry.id)}
            disabled={deleting}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-lg disabled:bg-gray-400"
          >
            <MdDelete size={16} />
            {deleting ? "Deleting..." : "Delete Inquiry"}
          </button>
        </div>
      </div>
    </div>
  );
}
