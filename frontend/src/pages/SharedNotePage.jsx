import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { api } from "../api/axios.js";
import { Loader } from "../components/ui/Loader.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";
import { formatDate } from "../utils/formatDate.js";

export default function SharedNotePage() {
  const { shareId } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/public/${shareId}`)
      .then((response) => setNote(response.data.note))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [shareId]);

  if (loading) return <Loader label="Opening shared note" />;
  if (error) return <EmptyState title="Shared note unavailable" description={error} />;

  return (
    <>
      <Helmet><title>{note.title} | Peblo</title></Helmet>
      <article className="glass mx-auto max-w-4xl rounded-xl p-6">
        <p className="text-sm text-cyan-300">Shared by {note.user?.name || "Peblo user"} • Edited {formatDate(note.updatedAt)}</p>
        <h1 className="mt-3 text-4xl font-bold text-white">{note.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {note.tags?.map((tag) => <span key={tag} className="rounded-full bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">#{tag}</span>)}
        </div>
        <div className="prose prose-invert mt-6 max-w-none prose-a:text-cyan-300">
          <ReactMarkdown>{note.content}</ReactMarkdown>
        </div>
      </article>
    </>
  );
}
