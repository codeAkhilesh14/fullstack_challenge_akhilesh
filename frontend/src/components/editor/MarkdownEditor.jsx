import { useCallback, useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";
import { FiArchive, FiCopy, FiEye, FiSave, FiShare2, FiStar, FiTrash2 } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { APP_URL } from "../../constants/app.js";
import {
  deleteNote,
  optimisticPatchNote,
  toggleArchive,
  togglePin,
  toggleShare,
  updateNote
} from "../../features/notes/notesSlice.js";
import { useAutosave } from "../../hooks/useAutosave.js";
import { AiPanel } from "./AiPanel.jsx";

export const MarkdownEditor = ({ note }) => {
  const dispatch = useDispatch();
  const { saving } = useSelector((state) => state.notes);
  const [draft, setDraft] = useState(note);
  const [preview, setPreview] = useState(false);

  useEffect(() => setDraft(note), [note]);

  const autosaveValue = useMemo(
    () => ({ title: draft.title, content: draft.content, tags: draft.tags, category: draft.category }),
    [draft.title, draft.content, draft.tags, draft.category]
  );

  const save = useCallback(
    async (value) => {
      dispatch(optimisticPatchNote({ id: note._id, data: value }));
      await dispatch(updateNote({ id: note._id, data: value })).unwrap();
    },
    [dispatch, note._id]
  );

  const status = useAutosave({ value: autosaveValue, onSave: save, enabled: Boolean(note?._id) });

  useEffect(() => {
    const listener = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        save(autosaveValue).then(() => toast.success("Saved"));
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [autosaveValue, save]);

  const tagsText = draft.tags?.join(", ") || "";
  const shareUrl = draft.isPublic && draft.shareId ? `${APP_URL}/share/${draft.shareId}` : "";

  const copyShare = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Share link copied");
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section className="glass min-h-[calc(100vh-7.5rem)] rounded-xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <input
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            className="min-w-0 flex-1 bg-transparent text-2xl font-bold text-white outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">{saving || status === "saving" ? "Saving..." : status === "saved" ? "Saved" : "Autosave ready"}</span>
            <button className="btn-secondary !px-3" onClick={() => setPreview((value) => !value)} title="Preview">
              <FiEye />
            </button>
            <button className="btn-secondary !px-3" onClick={() => dispatch(togglePin({ id: note._id, pinned: !note.pinned }))} title="Pin">
              <FiStar className={note.pinned ? "text-cyan-300" : ""} />
            </button>
            <button className="btn-secondary !px-3" onClick={() => dispatch(toggleArchive({ id: note._id, archived: !note.archived }))} title="Archive">
              <FiArchive />
            </button>
            <button className="btn-secondary !px-3" onClick={() => dispatch(toggleShare({ id: note._id, isPublic: !note.isPublic }))} title="Share">
              <FiShare2 className={note.isPublic ? "text-cyan-300" : ""} />
            </button>
            <button className="btn-secondary !px-3" onClick={() => save(autosaveValue)} title="Save">
              <FiSave />
            </button>
            <button className="btn-secondary !px-3 hover:!border-rose-300/60 hover:!bg-rose-500/10" onClick={() => dispatch(deleteNote(note._id))} title="Delete">
              <FiTrash2 />
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_180px]">
          <input
            className="input"
            value={tagsText}
            placeholder="tags: product, ideas"
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                tags: event.target.value.split(",").map((tag) => tag.trim()).filter(Boolean)
              }))
            }
          />
          <input className="input" value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))} />
        </div>

        {shareUrl ? (
          <button onClick={copyShare} className="mt-3 flex w-full items-center justify-between rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-left text-sm text-cyan-100">
            <span className="truncate">{shareUrl}</span>
            <FiCopy className="ml-3 shrink-0" />
          </button>
        ) : null}

        <div className="mt-4 min-h-[560px] rounded-xl border border-line bg-slate-950/45">
          {preview ? (
            <article className="prose prose-invert max-w-none p-5 prose-headings:text-white prose-a:text-cyan-300">
              <ReactMarkdown>{draft.content || "Nothing to preview yet."}</ReactMarkdown>
            </article>
          ) : (
            <textarea
              value={draft.content}
              onChange={(event) => setDraft((current) => ({ ...current, content: event.target.value }))}
              className="min-h-[560px] w-full resize-none bg-transparent p-5 font-mono text-sm leading-7 text-slate-100 outline-none placeholder:text-slate-600"
              placeholder="Write in markdown..."
            />
          )}
        </div>
      </section>
      <AiPanel note={note} />
    </div>
  );
};
