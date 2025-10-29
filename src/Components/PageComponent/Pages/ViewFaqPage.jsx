import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGetData from "../../../lib/GetDatas";

export default function ViewFaqPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: faq,
    loading,
    error,
  } = useGetData(`eligibilityrelevantquestions/${id}`);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Error: {error.message}</p>
      </div>
    );

  return (
    <div className="w-full py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">FAQ Details</h3>
            <button
              onClick={() => navigate("/faqs")}
              className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-lg transition duration-200"
            >
              Back to FAQs
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Question
              </h4>
              <p className="text-gray-900 text-lg font-semibold">
                {faq.question}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Answer</h4>
              <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={() => navigate(`/faq/edit/${id}`)}
              className="bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-lg transition duration-200"
            >
              Edit FAQ
            </button>
            <button
              onClick={() => navigate("/faqs")}
              className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-lg transition duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
