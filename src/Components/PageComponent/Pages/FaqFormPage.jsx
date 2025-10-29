import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import FaqForm from "./FaqForm";
import useGetData from "../../../lib/GetDatas";

export default function FaqFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch the FAQ item if we're in edit mode
  const { data: faqData, loading } = useGetData(
    id ? `eligibilityrelevantquestions/${id}` : null
  );

  const handleSuccess = () => {
    navigate("/faqs"); // Navigate to FAQ list page after success
  };

  const handleCancel = () => {
    navigate("/faqs"); // Navigate back to FAQ list
  };

  if (id && loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading...</p>
      </div>
    );

  return (
    <div className="w-full py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg p-6">
          <FaqForm
            editItem={id ? faqData : null}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
}
