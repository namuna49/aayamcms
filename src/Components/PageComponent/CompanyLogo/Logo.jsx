import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import axios from "axios";
import usePatchData from "../../../lib/PatchData";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import useDeleteData from "../../../lib/DeleteData";

const schema = yup.object().shape({
  logoId: yup.string().required("Logo is required"),
});

export default function CompanyLogo() {
  const { patch, load: patching } = usePatchData();
  const { post, load: posting } = usePostData();
  const { delete: deleteData, load: deleting } = useDeleteData();
  const { data, loading, error, refetch } = useGetData("companylogo");

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const logoData = data && data.length > 0 ? data[0] : null;
  const currentLogo = logoData?.logo;

  const fileUpload = (file, setFieldValue, fieldNameId, fieldNameUrl) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    const formData = new FormData();
    formData.append("images", file);

    axios
      .post("https://sitebackend.aayamglobal.com/fileupload/", formData)
      .then((res) => {
        const uploaded = res.data.fileupload;
        if (uploaded && uploaded.id) {
          setFieldValue(fieldNameId, uploaded.id);
          setFieldValue(fieldNameUrl, uploaded.imageurl);
          toast.success("Logo uploaded successfully!");
        } else {
          toast.error("Failed to get uploaded file data");
        }
      })
      .catch((err) => {
        console.error("Upload error:", err);
        toast.error("Image upload failed");
      });
  };

  const handleSubmit = (values, { resetForm }) => {
    const payload = {
      logo: values.logoId,
    };

    if (logoData) {
      patch(`companylogo/${logoData.id}`, payload)
        .then(() => {
          toast.success("Company logo updated successfully!");
          refetch();
        })
        .catch((err) => {
          console.error("Update error:", err);
          toast.error("Failed to update logo");
        });
    } else {
      post("companylogo", payload)
        .then(() => {
          toast.success("Company logo added successfully!");
          resetForm();
          refetch();
        })
        .catch((err) => {
          console.error("Create error:", err);
          toast.error("Failed to add logo");
        });
    }
  };

  const handleDelete = () => {
    if (!logoData?.id) return;

    if (window.confirm("Are you sure you want to delete the company logo?")) {
      deleteData(`companylogo/${logoData.id}`)
        .then(() => {
          toast.success("Company logo deleted successfully!");
          refetch();
        })
        .catch((err) => {
          console.error("Delete error:", err);
          toast.error("Failed to delete logo");
        });
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Company Logo Management
          </h3>
          <p className="text-sm text-gray-600">
            Upload or update your company's official logo.
          </p>
        </div>
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                logoId: currentLogo?.id || "",
                logoUrl: currentLogo?.imageurl || "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Company Logo *
                    </label>
                    <label
                      htmlFor="logo-upload"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition mt-2 min-h-[200px]"
                    >
                      {values.logoUrl ? (
                        <img
                          src={values.logoUrl}
                          alt="Company Logo"
                          className="max-h-40 max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center">
                          <BsImages className="text-gray-300 text-5xl mx-auto mb-2" />
                          <p className="text-sm text-gray-500">
                            Click to upload logo
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            Recommended: PNG, JPG, SVG (Max 5MB)
                          </p>
                        </div>
                      )}
                    </label>
                    <input
                      id="logo-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          fileUpload(file, setFieldValue, "logoId", "logoUrl");
                        }
                      }}
                    />
                    <ErrorMessage
                      name="logoId"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    <button
                      type="submit"
                      disabled={patching || posting}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {patching || posting
                        ? "Saving..."
                        : logoData
                        ? "Update Company Logo"
                        : "Add Company Logo"}
                    </button>

                    {logoData && (
                      <button
                        type="button"
                        onClick={handleDelete}
                        disabled={deleting}
                        className="bg-gray-600 hover:bg-gray-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {deleting ? "Deleting..." : "Delete Logo"}
                      </button>
                    )}

                    <button
                      type="button"
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                      onClick={() => toast("Secondary logo uploaded")}
                    >
                      Add Secondary Logo
                    </button>
                  </div>
                </Form>
              )}
            </Formik>

            {currentLogo ? (
              <div className="mt-10 border-t pt-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                  Current Company Logo
                </h4>

                <div className="flex justify-center">
                  <div className="w-48 h-48 border border-gray-200 rounded-lg flex flex-col items-center justify-center p-4 bg-white">
                    <img
                      src={currentLogo.imageurl}
                      alt="Current Company Logo"
                      className="max-w-full max-h-full object-contain"
                    />
                    <p className="text-xs mt-2 text-gray-500">Current Logo</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 border-t">
                <BsImages className="text-gray-300 text-6xl mx-auto mb-4" />
                <p className="text-gray-600">No company logo uploaded yet.</p>
                <p className="text-sm text-gray-500 mt-1">
                  Upload a logo using the form above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
