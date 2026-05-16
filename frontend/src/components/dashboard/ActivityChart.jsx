import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const ActivityChart = ({ data = [] }) => (
  <div className="glass rounded-xl p-5">
    <h3 className="font-semibold text-white">Weekly activity</h3>
    <div className="mt-4 h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="edits" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,.16)" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" allowDecimals={false} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(148,163,184,.2)", color: "#fff" }} />
          <Area type="monotone" dataKey="edits" stroke="#22d3ee" fill="url(#edits)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);
