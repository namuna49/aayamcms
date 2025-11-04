import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import toast from "react-hot-toast";
import {
  MdEdit,
  MdVisibility,
  MdDelete,
  MdImage,
  MdMoreVert,
} from "react-icons/md";
import Pagination from "../../Ui/Pagination";

export default function ImageList() {
  const { data, loading, error, refetch } = useGetData("fileupload");
  const { deleteData } = useDeleteData();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const itemsPerPage = 10;
  const imageData = data && Array.isArray(data) ? data : [];

  // Pagination logic
  const totalPages = Math.ceil(imageData.length / itemsPerPage);
  const paginatedImages = imageData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  const toggleDropdown = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Calculate position - show above if near bottom of screen
    const spaceBelow = viewportHeight - rect.bottom;
    const dropdownHeight = 120; // Approximate dropdown height

    let topPosition;
    if (spaceBelow < dropdownHeight) {
      // Not enough space below, show above the button
      topPosition = rect.top + window.scrollY - dropdownHeight - 5;
    } else {
      // Enough space below, show below the button
      topPosition = rect.bottom + window.scrollY + 5;
    }

    setDropdownPos({
      top: topPosition,
      left: rect.left + window.scrollX - 100, // Adjust horizontal position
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
      await deleteData(`fileupload/${id}`);
      toast.success("Image deleted successfully!");
      setShowDeleteModal(false);
      setOpen(false);
      setSelectedId(null);
      refetch();
    } catch {
      toast.error("Delete failed!");
    }
  };

  const handleImageLoad = (imageId) => {
    setLoadedImages((prev) => new Set(prev).add(imageId));
  };

  const handleImageError = (e, imageId) => {
    e.target.src = "/placeholder.jpg";
    e.target.alt = "Image not available";
    setLoadedImages((prev) => new Set(prev).add(imageId));
  };

  // Extract filename from URL
  const getFilenameFromUrl = (url) => {
    if (!url) return "N/A";
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;
      const filename = pathname.split("/").pop();
      return filename || "N/A";
    } catch {
      const parts = url.split("/");
      return parts.pop() || "N/A";
    }
  };

  const isUrlAccessible = (url) => {
    if (!url) return false;
    try {
      const urlObj = new URL(url);
      return (
        !urlObj.hostname.includes("localhost") &&
        !url.includes("undefined") &&
        urlObj.pathname !== "/uploads/undefined"
      );
    } catch {
      return false;
    }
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
          <h2 className="text-2xl font-bold text-gray-800">
            Images ({imageData.length})
          </h2>
          <button
            onClick={() => navigate("/images/add")}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition duration-200"
          >
            Add Image
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["ID", "Preview", "Filename", "Actions"].map((header, i) => (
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
              {paginatedImages.length > 0 ? (
                paginatedImages.map((image) => {
                  const isImageLoaded = loadedImages.has(image.id);
                  const filename = getFilenameFromUrl(image.imageurl);
                  const isAccessible = isUrlAccessible(image.imageurl);
                  const isDeleting = deletingIds.has(image.id);

                  return (
                    <tr
                      key={image.id}
                      className={`hover:bg-gray-50 transition duration-150 text-sm ${
                        isDeleting ? "opacity-50 pointer-events-none" : ""
                      }`}
                    >
                      {/* ID */}
                      <td className="py-3 px-5 font-medium text-gray-800">
                        {image.id}
                      </td>

                      {/* Preview */}
                      <td className="py-3 px-5">
                        <div className="relative h-16 w-24">
                          {!isImageLoaded && (
                            <div className="absolute inset-0 bg-gray-200 rounded-lg flex items-center justify-center">
                              <div className="animate-pulse bg-gray-300 h-8 w-8 rounded-full"></div>
                            </div>
                          )}
                          <img
                            src={
                              isAccessible ? image.imageurl : "/placeholder.jpg"
                            }
                            alt={`Preview ${image.id}`}
                            className={`h-16 w-24 object-cover rounded-lg border border-gray-200 shadow-sm ${
                              !isImageLoaded ? "opacity-0" : "opacity-100"
                            } transition-opacity duration-300`}
                            onLoad={() => handleImageLoad(image.id)}
                            onError={(e) => handleImageError(e, image.id)}
                            loading="lazy"
                          />
                          {!isAccessible && (
                            <div className="absolute inset-0 bg-yellow-100 bg-opacity-50 rounded-lg flex items-center justify-center">
                              <span className="text-xs text-yellow-800 font-medium text-center px-1">
                                Invalid URL
                              </span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Filename */}
                      <td className="py-3 px-5 text-gray-600 max-w-xs">
                        <div className="truncate" title={filename}>
                          {filename}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {isAccessible ? "Valid" : "Invalid URL"}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-3 text-center relative">
                        <button
                          onClick={(e) => toggleDropdown(e, image.id)}
                          disabled={isDeleting}
                          className="dropdown-button inline-flex items-center justify-center h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition duration-200 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-gray-500 border-t-transparent rounded-full"></div>
                          ) : (
                            <MdMoreVert size={18} />
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="py-16 px-4 text-center text-gray-400"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center mb-4">
                        <MdImage size={24} className="text-gray-400" />
                      </div>
                      <p className="text-lg font-semibold text-gray-500 mb-2">
                        No Images Found
                      </p>
                      <p className="text-sm text-gray-400 mb-4">
                        Add your first image to get started
                      </p>
                      <button
                        onClick={() => navigate("/images/add")}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-5 rounded-lg transition duration-200"
                      >
                        Add Image
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {imageData.length > itemsPerPage && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        )}

        {/* Delete Confirmation Modal */}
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
                  Delete Image
                </h3>
                <p className="text-gray-500 mb-6 text-sm">
                  Are you sure you want to delete this image? This action cannot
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

        {/* Dropdown menu with better positioning */}
        {open && (
          <div
            className="dropdown-menu fixed z-50 w-40 bg-white border border-gray-200 rounded-lg shadow-xl py-1"
            style={{
              top: dropdownPos.top,
              left: dropdownPos.left,
              maxHeight: "140px",
            }}
          >
            <button
              onClick={() => {
                navigate(`/images/view/${selectedId}`);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-blue-700 text-sm transition duration-150"
            >
              <MdVisibility size={16} /> View
            </button>

            <button
              onClick={() => {
                navigate(`/images/edit/${selectedId}`);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-green-700 text-sm transition duration-150"
            >
              <MdEdit size={16} /> Edit
            </button>

            <button
              onClick={() => {
                setOpen(false); // Close dropdown first
                setShowDeleteModal(true); // Then show delete modal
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
