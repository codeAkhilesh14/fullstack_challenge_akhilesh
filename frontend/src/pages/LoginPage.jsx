import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { login } from "../features/auth/authSlice.js";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (user) navigate(location.state?.from?.pathname || "/app", { replace: true });
  }, [user, navigate, location.state]);

  const submit = async (event) => {
    event.preventDefault();
    try {
      await dispatch(login(form)).unwrap();
      toast.success("Welcome back");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-md place-items-center">
      <Helmet><title>Login | Peblo</title></Helmet>
      <form onSubmit={submit} className="glass w-full rounded-xl p-6">
        <h1 className="text-3xl font-bold text-white">Login</h1>
        <p className="mt-2 text-sm text-slate-400">Continue to your AI notes workspace.</p>
        <div className="mt-6 space-y-3">
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        <button className="btn-primary mt-5 w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        <p className="mt-4 text-center text-sm text-slate-400">No account? <Link className="text-cyan-300" to="/signup">Create one</Link></p>
      </form>
    </section>
  );
}
