import { useState } from "react";
import axios from "axios";

const usePostData = () => {
  const [load, setLoading] = useState(false);
  const [err, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const post = async (url, payload, reset) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const config = payload instanceof FormData ? {} : {
        headers: { 'Content-Type': 'application/json' },
      };

      const res = axios.post(`https://sitebackend.aayamglobal.com/${url}`, payload, config)
 
      setResponse(res.data);
      if (reset) reset();
      return res.data;
    } catch (error) {
      console.error("Axios POST error:", error.response || error);
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { post, load, err, response };
};

export default usePostData;
