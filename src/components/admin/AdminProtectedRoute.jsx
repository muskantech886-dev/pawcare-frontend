
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { PawPrint } from "lucide-react";

function AdminProtectedRoute() {
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let isMounted = true;

        async function verifySession() {
            try {
                const response = await fetch("/api/admin/me", {
                    method: "GET",
                    credentials: "same-origin",
                });

                if (!response.ok) {
                    throw new Error("Authentication required");
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error("Invalid session");
                }

                if (isMounted) {
                    setStatus("authenticated");
                }
            } catch {
                if (isMounted) {
                    setStatus("unauthenticated");
                }
            }
        }

        verifySession();

        return () => {
            isMounted = false;
        };
    }, []);

    if (status === "checking") {
        return (
            <div className="min-h-screen bg-[#F7F7F2] flex flex-col items-center justify-center">
                <PawPrint
                    size={42}
                    className="text-pawcare-olive animate-pulse"
                />

                <p className="text-sm text-gray-500 mt-4">
                    Verifying admin session...
                </p>
            </div>
        );
    }

    if (status === "unauthenticated") {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}

export default AdminProtectedRoute;
