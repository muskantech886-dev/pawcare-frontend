
import { useState } from "react";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

function DeleteConfirmDialog({
    title = "Delete item?",
    description = "This action cannot be undone.",
    itemName = "",
    confirmText = "Delete",
    onConfirm,
    onClose,
}) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleConfirm() {
        try {
            setLoading(true);
            setError("");

            await onConfirm();
            onClose();
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-dialog-title"
                aria-describedby="delete-dialog-description"
                className="w-full max-w-md rounded-2xl bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-start justify-between p-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <AlertTriangle size={22} />
                        </div>

                        <div>
                            <h2
                                id="delete-dialog-title"
                                className="text-lg font-bold text-pawcare-black"
                            >
                                {title}
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Please confirm this action.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 disabled:opacity-50"
                        aria-label="Close dialog"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-5 pb-5">
                    <p
                        id="delete-dialog-description"
                        className="text-sm leading-6 text-gray-600"
                    >
                        {description}
                    </p>

                    {itemName && (
                        <div className="mt-3 rounded-xl border border-red-100 bg-red-50/60 px-4 py-3">
                            <p className="text-sm font-semibold text-pawcare-black">
                                {itemName}
                            </p>
                        </div>
                    )}

                    {error && (
                        <p
                            role="alert"
                            className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600"
                        >
                            {error}
                        </p>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            <Trash2 size={16} />
                        )}

                        {loading ? "Processing..." : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteConfirmDialog;
