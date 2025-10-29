import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGetData from "../../../lib/GetDatas";
import {
  MdArrowBack,
  MdCalendarToday,
  MdPerson,
  MdCategory,
} from "react-icons/md";

export default function ViewBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useGetData(`blogsandupdates/${id}`);
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    if (data) setBlog(data);
  }, [data]);

  if (loading)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="h-64 bg-gray-200 rounded-lg mb-6"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-500 text-lg">Error: {error.message}</p>
          <button
            onClick={() => navigate("/blogs")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-full"
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );

  if (!blog)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-lg">Blog not found</p>
        </div>
      </div>
    );

  return (
    <div className="w-full py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/blogs")}
          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 mb-6 transition font-medium"
        >
          <MdArrowBack size={18} /> Back to Blogs
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Blog Image */}
          <div className="w-full aspect-video bg-gray-100 overflow-hidden">
            {blog.blogimageid?.imageurl ? (
              <img
                src={blog.blogimageid.imageurl}
                alt={blog.blogtitle}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <div className="text-center text-gray-400">
                  <MdCalendarToday size={48} className="mx-auto mb-2" />
                  <p>No Image</p>
                </div>
              </div>
            )}
          </div>

          {/* Blog Content */}
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
              {blog.blogtitle}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 mb-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MdPerson size={16} />
                <span className="font-medium">By {blog.blogname}</span>
              </div>
              <div className="flex items-center gap-2">
                <MdCalendarToday size={16} />
                <span>{blog.blogdate}</span>
              </div>
              {blog.categoryStatus && (
                <div className="flex items-center gap-2">
                  <MdCategory size={16} />
                  <span className="font-medium">
                    {blog.categoryStatus.status}
                  </span>
                </div>
              )}
            </div>

            {/* Category Badge */}
            {blog.categoryStatus && (
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {blog.categoryStatus.status}
                </span>
              </div>
            )}

            {/* Description */}
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {blog.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
