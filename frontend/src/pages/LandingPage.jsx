import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBarChart2, FiCpu, FiEdit3, FiShare2 } from "react-icons/fi";
import { APP_NAME } from "../constants/app.js";

const features = [
  { icon: FiEdit3, title: "Markdown workspace", text: "Fast notes with tags, categories, pinning, archive and autosave." },
  { icon: FiCpu, title: "AI drafting", text: "Summaries, action items, suggested titles, rewrite and bullet conversion." },
  { icon: FiShare2, title: "Public sharing", text: "Toggle a note public and copy a clean share link instantly." },
  { icon: FiBarChart2, title: "Productivity dashboard", text: "Track note volume, weekly activity, tags and AI usage." }
];

export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>{APP_NAME}</title>
      </Helmet>
      <section className="grid min-h-[calc(100vh-8rem)] items-center gap-10 py-10 lg:grid-cols-[1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">AI notes workspace</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-white md:text-7xl">{APP_NAME}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A production-grade MERN workspace for thinking, writing, organizing and sharing notes with practical AI support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="btn-primary">
              Start writing
            </Link>
            <Link to="/login" className="btn-secondary">
              Sign in
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-xl p-4">
          <div className="rounded-lg border border-line bg-slate-950/65 p-4">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-5 space-y-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3 rounded-lg border border-line bg-white/[0.03] p-4">
                  <feature.icon className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <div>
                    <h3 className="font-semibold text-white">{feature.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
