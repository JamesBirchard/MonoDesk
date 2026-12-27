import './ToastNotification.css';

export default function ToastNotification({ message, visible }) {
  if (!visible || !message) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <span className="toast-dot" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}