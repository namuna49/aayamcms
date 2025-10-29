import React, { useState } from "react";
import {
  MdDelete,
  MdEdit,
  MdMoreVert,
  MdVisibility,
  MdImage,
} from "react-icons/md";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";

export default function BlogTable() {
  const { data, loading, error, refetch } = useGetData("blogsandupdates");
  const { deleteData } = useDeleteData();
  const navigate = useNavigate();

  const blogsData = Array.isArray(data) ? data : [];
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [deletingIds, setDeletingIds] = useState(new Set());

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    setDeletingIds((prev) => new Set(prev).add(id));

    try {
      await deleteData(`blogsandupdates/${id}`);
      toast.success("Blog deleted successfully!");
      refetch();
    } catch {
      toast.error("Delete failed!");
    } finally {
      setDeletingIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return "—";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  const getCategoryName = (category) => {
    return category?.status || "Uncategorized";
  };

  if (loading) return <p className="text-center py-10">Loading blogs...</p>;
  if (error)
    return (
      <p className="text-center py-10 text-red-500">Error: {error.message}</p>
    );

  return (
    <div className="w-full py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Blogs & Updates
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Total {blogsData.length} blog{blogsData.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={() => navigate("/addblog")}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Add Blog
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
          <table className="min-w-full">
            <thead className="bg-gray-50 text-sm font-semibold text-gray-700">
              <tr>
                <th className="py-4 px-4 text-left border-b w-20">Image</th>
                <th className="py-4 px-4 text-left border-b">Title</th>
                <th className="py-4 px-4 text-left border-b w-40">Category</th>
                <th className="py-4 px-4 text-left border-b w-32">Author</th>
                <th className="py-4 px-4 text-left border-b w-32">Date</th>
                <th className="py-4 px-4 text-left border-b">Description</th>
                <th className="py-4 px-4 text-center border-b w-20">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogsData.length > 0 ? (
                blogsData.map((blog) => {
                  const isDeleting = deletingIds.has(blog.id);

                  return (
                    <tr
                      key={blog.id}
                      className={`text-sm hover:bg-gray-50 border-b transition ${
                        isDeleting ? "opacity-50 pointer-events-none" : ""
                      }`}
                    >
                      <td className="py-3 px-4">
                        {blog.blogimageid?.imageurl ? (
                          <img
                            src={blog.blogimageid.imageurl}
                            alt={blog.blogtitle}
                            className="w-12 h-12 object-cover rounded-md border"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded-md border flex items-center justify-center">
                            <MdImage className="text-gray-400" size={20} />
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 font-medium">
                        <div
                          className="max-w-xs truncate"
                          title={blog.blogtitle}
                        >
                          {blog.blogtitle}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {getCategoryName(blog.categoryStatus)}
                        </span>
                      </td>
                      <td className="py-3 px-4">{blog.blogname}</td>
                      <td className="py-3 px-4 text-gray-600">
                        {blog.blogdate}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        <div className="max-w-md" title={blog.description}>
                          {truncateText(blog.description)}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center relative">
                        <button
                          onClick={() => toggleDropdown(blog.id)}
                          disabled={isDeleting}
                          className="h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-gray-500 border-t-transparent rounded-full"></div>
                          ) : (
                            <MdMoreVert size={18} />
                          )}
                        </button>

                        {openDropdownId === blog.id && (
                          <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                            <button
                              onClick={() => {
                                navigate(`/view/blog/${blog.id}`);
                                setOpenDropdownId(null);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-blue-50 flex items-center gap-3 text-blue-700 text-sm"
                            >
                              <MdVisibility size={16} /> View
                            </button>
                            <button
                              onClick={() => {
                                navigate(`/edit/blog/${blog.id}`);
                                setOpenDropdownId(null);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-green-50 flex items-center gap-3 text-green-700 text-sm"
                            >
                              <MdEdit size={16} /> Edit
                            </button>
                            <button
                              onClick={() => {
                                handleDelete(blog.id);
                                setOpenDropdownId(null);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-red-50 flex items-center gap-3 text-red-600 text-sm"
                            >
                              <MdDelete size={16} /> Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-gray-500">
                    <div className="flex flex-col items-center">
                      <MdImage className="text-gray-300 mb-3" size={48} />
                      <p className="text-lg mb-1">No blogs found</p>
                      <p className="text-sm text-gray-400">
                        Get started by creating your first blog post
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
