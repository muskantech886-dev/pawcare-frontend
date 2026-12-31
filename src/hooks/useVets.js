
import { useEffect, useState } from "react";

function useVets() {
    const [vets, setVets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchVets() {
            try {
                const response = await fetch("/api/vets");

                if (!response.ok) {
                    throw new Error("Failed to fetch veterinarians");
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error("Unable to load veterinarians");
                }

                setVets(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchVets();
    }, []);

    return { vets, loading, error };
}

export default useVets;
