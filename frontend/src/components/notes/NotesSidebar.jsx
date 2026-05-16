import { FiArchive, FiPlus, FiSearch, FiStar } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { createNote, selectNote, setFilters } from "../../features/notes/notesSlice.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useEffect, useState } from "react";
import { formatDate } from "../../utils/formatDate.js";
import { ListSkeleton } from "../ui/Skeleton.jsx";

export const NotesSidebar = ({ archived = false }) => {
  const dispatch = useDispatch();
  const { items, selectedId, loading, filters } = useSelector((state) => state.notes);
  const [search, setSearch] = useState(filters.search);
  const debouncedSearch = useDebounce(search, 350);

  useEffect(() => {
    dispatch(setFilters({ search: debouncedSearch, archived: archived ? "true" : "false" }));
  }, [debouncedSearch, archived, dispatch]);

  const handleCreate = () => {
    dispatch(createNote({ title: "Untitled note", content: "# New note\n\nStart writing...", category: "General", tags: [] }));
  };

  return (
    <aside className="glass flex h-[calc(100vh-7.5rem)] min-h-[520px] flex-col rounded-xl p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">{archived ? "Archive" : "Notes"}</p>
          <h2 className="text-xl font-semibold text-white">Workspace</h2>
        </div>
        {!archived ? (
          <button onClick={handleCreate} className="btn-primary !px-3" title="Create note">
            <FiPlus />
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-slate-950/60 px-3">
        <FiSearch className="text-slate-500" />
        <input
          className="w-full bg-transparent py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500"
          placeholder="Search notes..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <input
          className="input"
          placeholder="Tag"
          value={filters.tag}
          onChange={(event) => dispatch(setFilters({ tag: event.target.value }))}
        />
        <input
          className="input"
          placeholder="Category"
          value={filters.category}
          onChange={(event) => dispatch(setFilters({ category: event.target.value }))}
        />
      </div>

      <select className="input mt-3" value={filters.sort} onChange={(event) => dispatch(setFilters({ sort: event.target.value }))}>
        <option value="latest">Latest first</option>
        <option value="oldest">Oldest first</option>
        <option value="archived">Archived first</option>
      </select>

      <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
        {loading ? <ListSkeleton /> : null}
        {!loading &&
          items.map((note) => (
            <button
              key={note._id}
              onClick={() => dispatch(selectNote(note._id))}
              className={`w-full rounded-xl border p-3 text-left transition ${
                selectedId === note._id ? "border-cyan-300/70 bg-cyan-300/10" : "border-line bg-white/[0.03] hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="line-clamp-1 font-semibold text-white">{note.title}</h3>
                <span className="flex items-center gap-1 text-cyan-300">
                  {note.pinned ? <FiStar /> : null}
                  {note.archived ? <FiArchive /> : null}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-slate-400">{note.content || "No content yet"}</p>
              <p className="mt-3 text-xs text-slate-500">Edited {formatDate(note.updatedAt)}</p>
            </button>
          ))}
      </div>
    </aside>
  );
};
