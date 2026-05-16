import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { signup } from "../features/auth/authSlice.js";

export default function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (user) navigate("/app", { replace: true });
  }, [user, navigate]);

  const submit = async (event) => {
    event.preventDefault();
    try {
      await dispatch(signup(form)).unwrap();
      toast.success("Account created");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-md place-items-center">
      <Helmet><title>Signup | Peblo</title></Helmet>
      <form onSubmit={submit} className="glass w-full rounded-xl p-6">
        <h1 className="text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Build your private AI-powered notes system.</p>
        <div className="mt-6 space-y-3">
          <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        <button className="btn-primary mt-5 w-full" disabled={loading}>{loading ? "Creating..." : "Signup"}</button>
        <p className="mt-4 text-center text-sm text-slate-400">Already have an account? <Link className="text-cyan-300" to="/login">Login</Link></p>
      </form>
    </section>
  );
}
