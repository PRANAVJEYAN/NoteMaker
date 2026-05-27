import { Link } from 'react-router-dom';

const NoteCard = ({ note, onDelete, onTogglePin }) => {
  return (
    <article className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-sky-600">{note.category}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{note.title}</h3>
        </div>
        <button onClick={() => onTogglePin(note._id)} className="rounded-full border border-slate-200 px-3 py-1 text-sm dark:border-slate-700">
          {note.pinned ? 'Unpin' : 'Pin'}
        </button>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{note.content.length > 160 ? `${note.content.slice(0, 160)}...` : note.content}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {note.tags?.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
        <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
        <div className="flex gap-2">
          <Link to={`/edit/${note._id}`} className="rounded-full bg-sky-600 px-4 py-2 text-white transition hover:bg-sky-500">
            Edit
          </Link>
          <button onClick={() => onDelete(note._id)} className="rounded-full bg-rose-600 px-4 py-2 text-white transition hover:bg-rose-500">
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default NoteCard;
