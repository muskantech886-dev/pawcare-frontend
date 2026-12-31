import { useEffect, useState } from "react";

function useServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchServices() {
            try {
                const response = await fetch("/api/services");

                if (!response.ok) {
                    throw new Error("Failed to fetch services");
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error("Unable to load services");
                }

                setServices(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchServices();
    }, []);

    return { services, loading, error };
}

export default useServices;