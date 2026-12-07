export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <span>{toast.icon || '💧'}</span>
      <span>{toast.message}</span>
    </div>
  );
}
