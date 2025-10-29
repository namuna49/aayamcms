import { useState } from "react";
import axios from "axios";

const useUploadFile = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const uploadFile = async (file) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("https://sitebackend.aayamglobal.com/fileupload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResponse(res.data);
      return res.data; 
    } catch (error) {
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { uploadFile, load, err, response };
};

export default useUploadFile;
