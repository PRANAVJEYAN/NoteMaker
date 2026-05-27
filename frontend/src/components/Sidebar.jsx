const categories = ['All', 'Work', 'Personal', 'Ideas', 'Study', 'General'];

const Sidebar = ({ selected, onChange }) => {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Categories</h2>
      <div className="mt-4 grid gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onChange(category === 'All' ? '' : category)}
            className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${selected === category || (selected === '' && category === 'All') ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`}
          >
            {category}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
