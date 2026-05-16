import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FiArchive, FiCpu, FiFileText, FiTrendingUp } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboard } from "../features/dashboard/dashboardSlice.js";
import { StatCard } from "../components/ui/StatCard.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { ActivityChart } from "../components/dashboard/ActivityChart.jsx";
import { TagsCloud } from "../components/dashboard/TagsCloud.jsx";
import { formatDate } from "../utils/formatDate.js";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  if (loading && !stats) return <Loader label="Loading dashboard" />;

  const aiTotal = stats ? stats.aiUsage.analyze + stats.aiUsage.improve + stats.aiUsage.bullets : 0;

  return (
    <>
      <Helmet><title>Dashboard | Peblo</title></Helmet>
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Your workspace pulse</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiFileText} label="Total notes" value={stats?.totalNotes || 0} />
        <StatCard icon={FiTrendingUp} label="Active notes" value={stats?.activeNotes || 0} />
        <StatCard icon={FiArchive} label="Archived" value={stats?.archivedNotes || 0} />
        <StatCard icon={FiCpu} label="AI actions" value={aiTotal} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
        <ActivityChart data={stats?.weeklyActivity || []} />
        <TagsCloud tags={stats?.mostUsedTags || []} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="glass rounded-xl p-5">
          <h3 className="font-semibold text-white">Recently edited</h3>
          <div className="mt-4 space-y-3">
            {(stats?.recentNotes || []).map((note) => (
              <div key={note._id} className="rounded-lg border border-line bg-white/[0.03] p-3">
                <p className="font-medium text-white">{note.title}</p>
                <p className="mt-1 text-xs text-slate-500">{note.category} • {formatDate(note.updatedAt)}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="glass rounded-xl p-5">
          <h3 className="font-semibold text-white">Productivity insights</h3>
          <div className="mt-4 space-y-3">
            {(stats?.insights || []).map((insight) => (
              <p key={insight} className="rounded-lg border border-line bg-white/[0.03] p-3 text-sm text-slate-300">{insight}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
