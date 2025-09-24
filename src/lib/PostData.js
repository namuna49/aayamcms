import { useState, useCallback } from "react";
import axios from "axios";

const usePostData = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const postData = useCallback(async (url, postData) => {
        if (!url) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            const response = await axios.post(
                `https://sitebackend.aayamglobal.com/${url}`,
                postData
            );
            setData(response.data);
            return response.data;
        } catch (err) {
            console.error("Axios POST error:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, postData };
};

export default usePostData;