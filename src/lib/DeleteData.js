import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const useDeleteData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const deleteData = async (url) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await axios.delete(`https://sitebackend.aayamglobal.com/${url}/`);
      setResponse(res.data);
      toast.success('Data has been deleted successfully!'); // Changed to success
      return res.data;
    } catch (err) {
      console.error("DELETE error:", err);
      setError(err);
      toast.error('Delete failed!');
      throw err; // Important: re-throw the error
    } finally {
      setLoading(false);
    }
  };

  return { deleteData, loading, error, response };
};

export default useDeleteData;