import { useState } from "react";
import axios from "axios";

const usePatchData = () => {
    const [load, setLoading] = useState(false);
    const [err, setError] = useState(null);
    const [response, setResponse] = useState(null);

    const patchData = async (endpoint, payload) => {
        setLoading(true);
        setError(null);
        setResponse(null);

        try {
            const cleanEndpoint = endpoint.endsWith('/') ? endpoint.slice(0, -1) : endpoint;
            
            const isFormData = payload instanceof FormData;
            const contentType = isFormData ? 'multipart/form-data' : 'application/json';

            const res = await axios.patch(
                `https://sitebackend.aayamglobal.com/${cleanEndpoint}`,
                payload,
                {
                    headers: {
                        'Content-Type': contentType,
                    },
                }
            );

            setResponse(res.data);
            setLoading(false);
            return res.data;
        } catch (error) {
            console.error("PATCH error:", error);
            setError(error);
            setLoading(false);
            throw error;
        }
    };

    return { patchData, load, err, response };
};

export default usePatchData;