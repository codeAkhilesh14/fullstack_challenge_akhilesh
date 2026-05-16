import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotes } from "../features/notes/notesSlice.js";
import { NotesSidebar } from "../components/notes/NotesSidebar.jsx";
import { MarkdownEditor } from "../components/editor/MarkdownEditor.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";

export default function WorkspacePage() {
  const dispatch = useDispatch();
  const { items, selectedId, filters } = useSelector((state) => state.notes);
  const selectedNote = items.find((note) => note._id === selectedId);

  useEffect(() => {
    dispatch(fetchNotes(filters));
  }, [dispatch, filters]);

  return (
    <>
      <Helmet><title>Workspace | Peblo</title></Helmet>
      <div className="grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        <NotesSidebar />
        {selectedNote ? (
          <MarkdownEditor note={selectedNote} />
        ) : (
          <EmptyState title="No note selected" description="Create or select a note to start writing." />
        )}
      </div>
    </>
  );
}
