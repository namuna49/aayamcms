
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const useGetData = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(() => {
        if (!url) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            axios
                .get(`http://localhost:5000/${url}/`)
                // .get(`https://sitebackend.aayamglobal.com/${url}/`)

                .then((response) => {
                    setData(response.data);
                })
                .catch((err) => {
                    console.error("Axios GET error:", err);
                    setError(err);
                })
                .finally(() => {
                    setLoading(false);
                });
        } catch (err) {
            console.error("Unexpected error in GET request:", err);
            setError(err);
            setLoading(false);
        }
    }, [url]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
};

export default useGetData;
