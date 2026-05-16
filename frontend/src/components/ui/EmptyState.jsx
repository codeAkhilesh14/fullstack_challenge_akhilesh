import { FiFileText } from "react-icons/fi";

export const EmptyState = ({ title, description, action }) => (
  <div className="glass flex min-h-[300px] flex-col items-center justify-center rounded-xl p-8 text-center">
    <FiFileText className="mb-4 h-10 w-10 text-cyan-300" />
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 max-w-md text-sm text-slate-400">{description}</p>
    {action ? <div className="mt-5">{action}</div> : null}
  </div>
);
