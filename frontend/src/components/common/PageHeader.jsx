export const PageHeader = ({ eyebrow, title, description }) => (
  <div className="mb-6">
    {eyebrow ? <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">{eyebrow}</p> : null}
    <h1 className="mt-2 text-3xl font-bold text-white">{title}</h1>
    {description ? <p className="mt-2 text-slate-400">{description}</p> : null}
  </div>
);
