import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchNotes, deleteNote, pinNote } from '../services/noteService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import Sidebar from '../components/Sidebar';
import NoteCard from '../components/NoteCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import SkeletonCard from '../components/SkeletonCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  const loadNotes = async () => {
    setLoading(true);
    try {
      const result = await fetchNotes({ q: query, category, page, limit: 8 });
      setNotes(result.data.notes);
      setPagination(result.data.pagination);
    } catch (error) {
      showToast('error', error.message || 'Unable to load notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [query, category, page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note permanently?')) return;
    try {
      await deleteNote(id);
      showToast('success', 'Note deleted');
      loadNotes();
    } catch (error) {
      showToast('error', error.message || 'Delete failed');
    }
  };

  const handleTogglePin = async (id) => {
    try {
      await pinNote(id);
      loadNotes();
    } catch (error) {
      showToast('error', error.message || 'Could not pin note');
    }
  };

  const stats = useMemo(() => {
    const pinned = notes.filter((note) => note.pinned).length;
    return {
      total: pagination.total,
      pinned,
      recent: notes.slice(0, 3),
    };
  }, [notes, pagination.total]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Hello, {user?.name}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Your note workspace is ready. Search, pin, and organize your latest writing.</p>
          <div className="mt-6 grid gap-3">
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Total notes</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{stats.total}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Pinned</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{stats.pinned}</p>
            </div>
          </div>
        </div>

        <Sidebar selected={category} onChange={setCategory} />
      </div>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recent notes</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Manage notes, filter categories, and keep your workflow organized.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-400 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-72"
            />
            <Link to="/create" className="rounded-3xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
              New note
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : notes.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} onDelete={handleDelete} onTogglePin={handleTogglePin} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No notes yet"
            message="Create your first note to see it appear on your dashboard."
            actionText="Create note"
            onAction={() => window.location.assign('/create')}
          />
        )}

        {pagination.pages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-white p-4 text-sm shadow-soft dark:bg-slate-900">
            {Array.from({ length: pagination.pages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`rounded-full px-4 py-2 transition ${page === index + 1 ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
