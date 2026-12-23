import { useState } from "react";
import { ArrowUpRight, CircleDollarSign, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "register") await register(name, email, password);
      else await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-screen">
      <div className="auth-art">
        <div className="auth-brand"><CircleDollarSign size={25} /> moneta<span>.</span></div>
        <div className="art-content">
          <div className="eyebrow"><Sparkles size={14} /> YOUR MONEY, IN FOCUS</div>
          <h1>Make every<br />rupee <span>count.</span></h1>
          <p>A calmer, clearer way to understand your money. Track your spending, plan ahead and make confident decisions.</p>
          <div className="art-stat"><div className="stat-orbit">₹</div><div><strong>Clarity over complexity</strong><small>Your financial picture, all in one place.</small></div></div>
        </div>
        <div className="art-footer"><ShieldCheck size={15} /> Your account is protected with encrypted passwords and secure sessions.</div>
      </div>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <div className="mobile-brand"><CircleDollarSign /> moneta<span>.</span></div>
          <p className="muted-label">{mode === "login" ? "WELCOME BACK" : "GET STARTED"}</p>
          <h2>{mode === "login" ? "Sign in to Moneta" : "Create your account"}</h2>
          <p className="subtle">{mode === "login" ? "Enter your details to access your dashboard." : "A few details and you're ready to go."}</p>
          <form className="form-stack auth-form" onSubmit={submit}>
            {mode === "register" && <label>Full name<input value={name} onChange={e => setName(e.target.value)} required placeholder="Your name" /></label>}
            <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
            <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength="8" placeholder="At least 8 characters" /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="button primary full" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"} <ArrowUpRight size={17} /></button>
          </form>
          <p className="switch-auth">{mode === "login" ? "New to Moneta?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in"}</button></p>
        </div>
      </section>
    </main>
  );
}
