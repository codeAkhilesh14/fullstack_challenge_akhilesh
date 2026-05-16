import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotes } from "../features/notes/notesSlice.js";
import { NotesSidebar } from "../components/notes/NotesSidebar.jsx";
import { MarkdownEditor } from "../components/editor/MarkdownEditor.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";

export default function ArchivePage() {
  const dispatch = useDispatch();
  const { items, selectedId, filters } = useSelector((state) => state.notes);
  const selectedNote = items.find((note) => note._id === selectedId);

  useEffect(() => {
    dispatch(fetchNotes({ ...filters, archived: "true" }));
  }, [dispatch, filters]);

  return (
    <>
      <Helmet><title>Archive | Peblo</title></Helmet>
      <div className="grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        <NotesSidebar archived />
        {selectedNote ? <MarkdownEditor note={selectedNote} /> : <EmptyState title="Archive is quiet" description="Archived notes will appear here." />}
      </div>
    </>
  );
}
