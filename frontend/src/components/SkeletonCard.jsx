const SkeletonCard = () => {
  return (
    <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="h-5 w-1/3 rounded-full bg-slate-200 dark:bg-slate-700"></div>
      <div className="mt-4 h-6 w-3/4 rounded-full bg-slate-200 dark:bg-slate-700"></div>
      <div className="mt-4 space-y-3">
        <div className="h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700"></div>
        <div className="h-4 w-5/6 rounded-full bg-slate-200 dark:bg-slate-700"></div>
      </div>
      <div className="mt-5 flex gap-3">
        <div className="h-10 w-20 rounded-full bg-slate-200 dark:bg-slate-700"></div>
        <div className="h-10 w-20 rounded-full bg-slate-200 dark:bg-slate-700"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
