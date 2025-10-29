import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import toast from "react-hot-toast";
import { MdEdit, MdVisibility, MdDelete, MdImage } from "react-icons/md";

export default function ImageList() {
  const { data, loading, error, refetch } = useGetData("fileupload");
  const { deleteData } = useDeleteData();
  const navigate = useNavigate();
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [deletingIds, setDeletingIds] = useState(new Set());

  // Handle loading and error states
  if (loading) return <p className="text-center py-10">Loading images...</p>;
  if (error)
    return <p className="text-center py-10 text-red-500">{error.message}</p>;

  // Safely handle data - check if data exists and is an array
  const imageData = data && Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    setDeletingIds((prev) => new Set(prev).add(id));

    try {
      await deleteData(`fileupload/${id}`);
      toast.success("Image deleted successfully!");

      // Force immediate refetch
      refetch();
    } catch (err) {
      toast.error("Failed to delete image!");
      console.error("Delete error:", err);
    } finally {
      setDeletingIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleView = (image) => {
    navigate(`/images/view/${image.id}`, { state: { image } });
  };

  const handleEdit = (image) => {
    navigate(`/images/edit/${image.id}`, { state: { image } });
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

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-800">
          Images ({imageData.length})
        </h2>
        <button
          onClick={() => navigate("/images/add")}
          className="px-6 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Add Image
        </button>
      </div>

      {imageData.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
          <MdImage className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 text-lg mb-2">No images uploaded yet</p>
          <p className="text-gray-400 text-sm">
            Get started by uploading your first image
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left w-16">ID</th>
                <th className="px-4 py-3 text-left">Preview</th>
                <th className="px-4 py-3 text-left">Filename</th>
                <th className="px-4 py-3 text-left w-48">Actions</th>
              </tr>
            </thead>
            <tbody>
              {imageData.map((image) => {
                const isImageLoaded = loadedImages.has(image.id);
                const filename = getFilenameFromUrl(image.imageurl);
                const isAccessible = isUrlAccessible(image.imageurl);
                const isDeleting = deletingIds.has(image.id);

                return (
                  <tr
                    key={image.id}
                    className={`border-t hover:bg-gray-50 transition ${
                      isDeleting ? "opacity-50 pointer-events-none" : ""
                    }`}
                  >
                    <td className="px-4 py-3 font-medium">{image.id}</td>
                    <td className="px-4 py-3">
                      <div className="relative h-16 w-24">
                        {!isImageLoaded && (
                          <div className="absolute inset-0 bg-gray-200 rounded-md flex items-center justify-center">
                            <div className="animate-pulse bg-gray-300 h-8 w-8 rounded-full"></div>
                          </div>
                        )}
                        <img
                          src={
                            isAccessible ? image.imageurl : "/placeholder.jpg"
                          }
                          alt={`Preview ${image.id}`}
                          className={`h-16 w-24 object-cover rounded-md border border-gray-200 ${
                            !isImageLoaded ? "opacity-0" : "opacity-100"
                          } transition-opacity duration-300`}
                          onLoad={() => handleImageLoad(image.id)}
                          onError={(e) => handleImageError(e, image.id)}
                          loading="lazy"
                        />
                        {!isAccessible && (
                          <div className="absolute inset-0 bg-yellow-100 bg-opacity-50 rounded-md flex items-center justify-center">
                            <span className="text-xs text-yellow-800 font-medium text-center px-1">
                              Invalid URL
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <div className="max-w-xs truncate" title={filename}>
                        {filename}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {isAccessible ? "Valid" : "Invalid URL"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleView(image)}
                          disabled={isDeleting}
                          className="p-2 rounded-full bg-green-600 hover:bg-green-700 text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="View image"
                        >
                          <MdVisibility size={18} />
                        </button>
                        <button
                          onClick={() => handleEdit(image)}
                          disabled={isDeleting}
                          className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Edit image"
                        >
                          <MdEdit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(image.id)}
                          disabled={isDeleting}
                          className="p-2 rounded-full bg-red-600 hover:bg-red-700 text-white transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Delete image"
                        >
                          {isDeleting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                          ) : (
                            <MdDelete size={18} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
