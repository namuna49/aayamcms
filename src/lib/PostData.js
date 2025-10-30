import axios from "axios";
import { useState } from "react";

const usePostData = () => {
  const [load, setLoad] = useState(false);

  const post = async (url, data) => {
    setLoad(true);
    try {
      const isFormData = data instanceof FormData;
      const res = await axios.post(
        `https://sitebackend.aayamglobal.com/${url}`,
        data,
        {
          headers: {
            "Content-Type": isFormData ? "multipart/form-data" : "application/json",
          },
        }
      );
      return res;
    } catch (error) {
      console.error("POST error:", error);
      throw error;
    } finally {
      setLoad(false);
    }
  };

  return { post, load };
};

export default usePostData;
