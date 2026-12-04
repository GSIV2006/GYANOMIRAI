import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../services/store";
import { useApp } from "../context/AppContext";
import { Heading } from "../components/UI";
export default function Auth() {
  const { enterLocal, configured } = useApp(),
    navigate = useNavigate(),
    signup = useLocation().pathname === "/signup";
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const { data, error } = await supabase.auth[
        signup ? "signUp" : "signInWithPassword"
      ]({ email, password });
      if (error) throw error;
      if (data.session) navigate("/dashboard");
      else setNotice("Check your email to confirm your account, then sign in.");
    } catch (e) {
      setNotice(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="narrow">
      <Heading
        eyebrow="YOUR NEXT CHAPTER"
        title={signup ? "Start with possibility." : "Welcome back."}
      >
        A little clarity goes a long way.
      </Heading>
      <div className="panel">
        {configured ? (
          <form onSubmit={submit}>
            <label>
              Email
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Password
              <input
                required
                minLength={8}
                type="password"
                autoComplete={signup ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button className="button" disabled={busy}>
              {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
            </button>
          </form>
        ) : (
          <p>
            Cloud accounts need Supabase configuration. You can explore and save
            your own plan on this device now.
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        <hr />
        <button
          className="button secondary"
          onClick={() => {
            enterLocal();
            navigate("/onboarding");
          }}
        >
          Continue on this device
        </button>
        <p className="small">
          Local workspace: no account, no cloud sync. Data stays in this
          browser. Export a backup from Settings.
        </p>
        {configured && (
          <Link to={signup ? "/login" : "/signup"}>
            {signup ? "Already have an account? Sign in" : "Create an account"}
          </Link>
        )}
      </div>
    </div>
  );
}
