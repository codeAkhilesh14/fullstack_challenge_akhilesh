import { FiCheckCircle, FiCpu, FiList, FiPenTool } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { HashLoader } from "react-spinners";
import toast from "react-hot-toast";
import { analyzeNote, bulletizeNote, improveNote } from "../../features/ai/aiSlice.js";

export const AiPanel = ({ note }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.ai);

  const run = async (action, message) => {
    try {
      await dispatch(action(note._id)).unwrap();
      toast.success(message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <aside className="glass rounded-xl p-4 xl:sticky xl:top-20 xl:h-[calc(100vh-7.5rem)]">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-cyan-300/15 p-2 text-cyan-300">
          <FiCpu />
        </span>
        <div>
          <h3 className="font-semibold text-white">AI assistant</h3>
          <p className="text-xs text-slate-500">DeepSeek via OpenRouter</p>
        </div>
      </div>

      {loading ? (
        <div className="my-8 flex flex-col items-center gap-3">
          <HashLoader color="#22d3ee" size={36} />
          <p className="text-sm text-slate-400">Processing note...</p>
        </div>
      ) : null}

      <div className="mt-5 grid gap-2">
        <button className="btn-primary" onClick={() => run(analyzeNote, "Analysis generated")} disabled={loading}>
          <FiCpu /> Generate summary
        </button>
        <button className="btn-secondary" onClick={() => run(improveNote, "Writing improved")} disabled={loading}>
          <FiPenTool /> Improve writing
        </button>
        <button className="btn-secondary" onClick={() => run(bulletizeNote, "Converted to bullets")} disabled={loading}>
          <FiList /> Bullet points
        </button>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Summary</p>
          <p className="mt-2 text-sm text-slate-300">{note.aiSummary || "Run AI analysis to generate a focused summary."}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Action items</p>
          <div className="mt-2 space-y-2">
            {(note.aiActionItems || []).length ? (
              note.aiActionItems.map((item) => (
                <div key={item} className="flex gap-2 text-sm text-slate-300">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No action items yet.</p>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Suggested title</p>
          <p className="mt-2 text-sm text-cyan-100">{note.aiSuggestedTitle || "Not generated yet"}</p>
        </div>
      </div>
    </aside>
  );
};
