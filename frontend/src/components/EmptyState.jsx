const EmptyState = ({ title, message, actionText, onAction }) => {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900/70">
      <p className="text-sm uppercase tracking-[0.2em] text-sky-600">{title}</p>
      <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">{message}</h2>
      {onAction ? (
        <button onClick={onAction} className="mt-6 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
          {actionText}
        </button>
      ) : null}
    </div>
  );
};

export default EmptyState;
