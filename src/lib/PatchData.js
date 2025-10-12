import { useState, useCallback } from "react";
import axios from "axios";

const usePatchData = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const patchData = useCallback(async (url, patchData) => {
        if (!url) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            const response = await axios.patch(
                `https://sitebackend.aayamglobal.com/${url}`,
                patchData,
                {
                    headers: {
                        'Content-Type': 'application/json', 
                    }
                }
            );
            setData(response.data);
            return response.data;
        } catch (err) {
            console.error("Axios PATCH error:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, patchData };
};

export default usePatchData;