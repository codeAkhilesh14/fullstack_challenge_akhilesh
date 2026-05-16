import { Helmet } from "react-helmet-async";
import { useSelector } from "react-redux";

export default function ProfilePage() {
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <Helmet><title>Profile | Peblo</title></Helmet>
      <section className="glass mx-auto max-w-2xl rounded-xl p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-cyan-300 text-2xl font-bold text-slate-950">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
            <p className="text-slate-400">{user?.email}</p>
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-line bg-white/[0.03] p-4">
          <p className="text-sm text-slate-300">Your profile is secured with JWT authentication, HTTP-only cookie support, and persisted Redux state.</p>
        </div>
      </section>
    </>
  );
}
