
import React, { useEffect } from "react";

function AutohideSnackbar({
  message,
  open,
  onClose,
  severity = "success"
}) {
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={`snackbar snackbar-${severity}`}
      role="status"
    >
      <span>{message}</span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}

export default AutohideSnackbar;
