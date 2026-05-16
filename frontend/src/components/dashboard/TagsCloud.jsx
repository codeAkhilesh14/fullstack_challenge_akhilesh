export const TagsCloud = ({ tags = [] }) => (
  <div className="glass rounded-xl p-5">
    <h3 className="font-semibold text-white">Most used tags</h3>
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.length ? (
        tags.map((tag) => (
          <span key={tag.tag} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">
            #{tag.tag} <span className="text-slate-400">{tag.count}</span>
          </span>
        ))
      ) : (
        <p className="text-sm text-slate-500">Tags appear here as you organize notes.</p>
      )}
    </div>
  </div>
);
