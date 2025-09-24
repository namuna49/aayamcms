import { useState, useCallback } from "react";
import axios from "axios";

const useDeleteData = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const deleteData = useCallback(async (url) => {
        if (!url) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            const response = await axios.delete(
                `https://sitebackend.aayamglobal.com/${url}`
            );
            setData(response.data);
            return response.data;
        } catch (err) {
            console.error("Axios DELETE error:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, deleteData };
};

export default useDeleteData;