import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/**
 * Toast Component
 * ---------------
 * Renders non-intrusive feedback notifications (success, error, info)
 * with conditional styling and a manual dismiss button.
 */
function Toast({ notifications, onDismiss }) {
  if (notifications.length === 0) {
    return null;
  }

  return (
    <div
      className="toast-container"
      aria-live="polite"
      aria-atomic="true"
    >
      {notifications.map((note) => {
        const isError = note.type === 'error';
        const isInfo = note.type === 'info';
        const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;

        return (
          <div
            key={note.id}
            className={`toast toast--${note.type || 'success'}`}
            role={isError ? 'alert' : 'status'}
          >
            <Icon size={18} strokeWidth={2.2} className="toast-icon" aria-hidden="true" />
            <span className="toast-message">{note.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => onDismiss(note.id)}
              aria-label="Dismiss notification"
            >
              <X size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Toast;
