import { motion } from "framer-motion";

export const StatCard = ({ icon: Icon, label, value, detail }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-xl p-5"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-2 text-3xl font-bold text-white">{value}</p>
      </div>
      {Icon ? <Icon className="h-8 w-8 text-cyan-300" /> : null}
    </div>
    {detail ? <p className="mt-3 text-xs text-slate-500">{detail}</p> : null}
  </motion.div>
);
