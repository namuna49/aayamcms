import React, { useState, useEffect } from "react";
import { MdDelete, MdEdit, MdMoreVert, MdVisibility } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import Pagination from "../../Ui/Pagination";

export default function EventsTable() {
  const { data, loading, error, refetch } = useGetData("eventsandupdates");
  const { deleteData } = useDeleteData();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false); // Separate state for delete modal

  const itemsPerPage = 3;
  const eventsData = Array.isArray(data) ? data : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        open &&
        !e.target.closest(".dropdown-button") &&
        !e.target.closest(".dropdown-menu")
      ) {
        setOpen(false);
        setSelectedId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const totalPages = Math.ceil(eventsData.length / itemsPerPage);
  const paginatedEvents = eventsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleDropdown = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setDropdownPos({
      top: rect.bottom + window.scrollY + 5,
      left: rect.left - 100,
    });
    if (open && selectedId === id) {
      setOpen(false);
      setSelectedId(null);
    } else {
      setOpen(true);
      setSelectedId(id);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteData(`eventsandupdates/${id}`);
      toast.success("Event deleted successfully!");
      setShowDeleteModal(false);
      setOpen(false);
      setSelectedId(null);
      refetch();
    } catch {
      toast.error("Delete failed!");
    }
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase();
    switch (statusLower) {
      case "upcoming":
        return "bg-blue-100 text-blue-700";
      case "active":
        return "bg-green-100 text-green-700";
      case "completed":
        return "bg-gray-100 text-gray-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const truncateDescription = (text, maxLength = 100) => {
    if (!text) return "—";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (loading)
    return <p className="text-gray-500 text-center py-8">Loading...</p>;
  if (error)
    return (
      <p className="text-red-500 text-center py-8">Error: {error.message}</p>
    );

  return (
    <div className="w-full py-8 relative">
      <div>
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Events & Updates</h2>
          <button
            onClick={() => navigate("/addevent")}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition duration-200"
          >
            Add Event
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Image",
                  "Title",
                  "Status",
                  "Date",
                  "Location",
                  "Description",
                  "Actions",
                ].map((header, i) => (
                  <th
                    key={i}
                    className={`py-4 px-5 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 ${
                      header === "Actions" ? "text-center" : ""
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {paginatedEvents.length > 0 ? (
                paginatedEvents.map((event) => (
                  <tr
                    key={event.id}
                    className="hover:bg-gray-50 transition duration-150 text-sm"
                  >
                    {/* Image */}
                    <td className="py-3 px-5">
                      {event.eventimageid?.imageurl ? (
                        <img
                          src={event.eventimageid.imageurl}
                          alt={event.title}
                          className="w-14 h-14 object-cover rounded-lg border border-gray-200 shadow-sm"
                        />
                      ) : (
                        <div className="w-14 h-14 flex items-center justify-center bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400">
                          No Image
                        </div>
                      )}
                    </td>

                    {/* Title */}
                    <td className="py-3 px-5 font-medium text-gray-800 max-w-xs truncate">
                      {event.title}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          event.eventstatus
                        )}`}
                      >
                        {event.eventstatus || "—"}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-5 text-gray-600 whitespace-nowrap">
                      {event.eventdate
                        ? new Date(event.eventdate).toLocaleDateString()
                        : "—"}
                    </td>

                    {/* Location */}
                    <td className="py-3 px-5 text-gray-700 max-w-xs truncate">
                      {event.eventlocation || "—"}
                    </td>

                    {/* Description */}
                    <td className="py-3 px-5 text-gray-600 max-w-xs">
                      <div className="line-clamp-2 leading-relaxed">
                        {truncateDescription(event.eventdescription)}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 text-center relative">
                      <button
                        onClick={(e) => toggleDropdown(e, event.id)}
                        className="dropdown-button inline-flex items-center justify-center h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition duration-200"
                      >
                        <MdMoreVert size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="py-16 px-4 text-center text-gray-400"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center mb-4">
                        <span className="text-3xl">📅</span>
                      </div>
                      <p className="text-lg font-semibold text-gray-500 mb-2">
                        No Events Found
                      </p>
                      <p className="text-sm text-gray-400 mb-4">
                        Add your first event to get started
                      </p>
                      <button
                        onClick={() => navigate("/addevent")}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-5 rounded-lg transition duration-200"
                      >
                        Add Event
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {eventsData.length > itemsPerPage && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        )}

        {showDeleteModal && (
          <div
            onClick={() => setShowDeleteModal(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-6 rounded-2xl w-[22rem] shadow-2xl border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L4.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Delete Event
                </h3>
                <p className="text-gray-500 mb-6 text-sm">
                  Are you sure you want to delete this event? This action cannot
                  be undone.
                </p>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(selectedId)}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {open && (
          <div
            className="dropdown-menu fixed z-50 w-40 bg-white border border-gray-200 rounded-lg shadow-xl py-1"
            style={{ top: dropdownPos.top, left: dropdownPos.left }}
          >
            <button
              onClick={() => {
                navigate(`/view/event/${selectedId}`);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-blue-700 text-sm transition duration-150"
            >
              <MdVisibility size={16} /> View
            </button>

            <button
              onClick={() => {
                navigate(`/edit/event/${selectedId}`);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-green-700 text-sm transition duration-150"
            >
              <MdEdit size={16} /> Edit
            </button>

            <button
              onClick={() => {
                setOpen(false);
                setShowDeleteModal(true);
              }}
              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-red-600 text-sm transition duration-150"
            >
              <MdDelete size={16} /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
