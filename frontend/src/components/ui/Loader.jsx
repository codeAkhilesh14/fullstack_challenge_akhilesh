import { HashLoader } from "react-spinners";

export const Loader = ({ label = "Loading" }) => (
  <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 text-slate-300">
    <HashLoader color="#22d3ee" size={42} />
    <p className="text-sm">{label}</p>
  </div>
);
