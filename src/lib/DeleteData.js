import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const useDeleteData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const deleteData = (url) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      axios
        .delete(`http://localhost:5000/${url}`)
        // .delete(`https://sitebackend.aayamglobal.com/${url}`)
        .then((res) => {
          setResponse(res.data);
          toast.error('data has been deleted')
        })
        .catch((err) => {
          console.error("DELETE error:", err);
          setError(err);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (err) {
      console.error("Unexpected DELETE error:", err);
      setError(err);
      setLoading(false);
    }
  };

  return { deleteData, loading, error, response };
};

export default useDeleteData;
