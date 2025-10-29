import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGetData from "../../../lib/GetDatas";
import { MdArrowBack, MdCalendarToday, MdEvent } from "react-icons/md";

export default function ViewNotice({ notice: propNotice, onClose }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useGetData(id ? `notices/${id}` : null);
  const [notice, setNotice] = useState(propNotice || null);

  useEffect(() => {
    if (data) setNotice(data);
  }, [data, propNotice]);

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
            onClick={() => navigate("/notices")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-full"
          >
            Back to Notices
          </button>
        </div>
      </div>
    );

  if (!notice)
    return (
      <div className="w-full py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-lg">Notice not found</p>
          <button
            onClick={() => navigate("/notices")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-full"
          >
            Back to Notices
          </button>
        </div>
      </div>
    );

  const handleBack = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/notices");
    }
  };

  return (
    <div className="w-full py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 mb-6 transition font-medium"
        >
          <MdArrowBack size={18} /> Back to Notices
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Notice Image */}
          <div className="w-full aspect-video bg-gray-100 overflow-hidden">
            {notice.imageid?.imageurl ? (
              <img
                src={notice.imageid.imageurl}
                alt={notice.event}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error(
                    "Image failed to load:",
                    notice.imageid?.imageurl
                  );
                  e.target.style.display = "none";
                  const fallback = e.target.nextSibling;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <div className="text-center text-gray-400">
                  <MdEvent size={48} className="mx-auto mb-2" />
                  <p>No Image Available</p>
                </div>
              </div>
            )}
            {/* Fallback for image loading error */}
            <div className="hidden w-full h-full items-center justify-center bg-gray-200">
              <div className="text-center text-gray-400">
                <MdEvent size={48} className="mx-auto mb-2" />
                <p>Image Failed to Load</p>
              </div>
            </div>
          </div>

          {/* Notice Content */}
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
              {notice.event}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 mb-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MdCalendarToday size={16} />
                <span className="font-medium">{notice.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MdEvent size={16} />
                <span>Official Notice</span>
              </div>
            </div>

            {/* Image ID Badge */}
            {notice.imageid?.id && (
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  Image ID: {notice.imageid.id}
                </span>
              </div>
            )}

            {/* Description */}
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
                {notice.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div>
                  Notice ID: <span className="font-medium">{notice.id}</span>
                </div>
                {notice.imageid?.imageurl && (
                  <div className="text-right">
                    <p className="text-xs text-gray-400 truncate max-w-xs">
                      Image URL: {notice.imageid.imageurl}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
