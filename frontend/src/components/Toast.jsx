const typeStyles = {
  success: 'bg-emerald-600 text-white',
  error: 'bg-rose-600 text-white',
  info: 'bg-sky-600 text-white',
};

const Toast = ({ toasts }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-full max-w-xs flex-col gap-3">
      {toasts.map((toast) => (
        <div key={toast.id} className={`rounded-2xl px-4 py-3 shadow-soft ${typeStyles[toast.type] || typeStyles.info}`}>
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      ))}
    </div>
  );
};

export default Toast;
