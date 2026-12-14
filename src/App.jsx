import { lazy, Suspense, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginSuccess } from "./store/authSlice";
import { AlertCircle, BookOpen, Eye, EyeOff, Loader2, Lock, User as UserIcon } from "lucide-react";
import { USERS } from "./utils";

const loadShell = () => import("./Shell");
const Shell = lazy(loadShell);

/* ---------- Login page ---------- */

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setError("");

    // Basic input validation
    const uname = username.trim().toLowerCase();
    if (!uname || !password) {
      setError("Username and password are required");
      return;
    }
    if (uname.length > 50 || password.length > 100) {
      setError("Input is too long");
      return;
    }

    setBusy(true);

    loadShell();
    import("./Overview");

    setTimeout(() => {
      const found = USERS.find(
        (u) => u.username === uname && u.password === password
      );

      if (found) {
        // password store pannaadhu, name + role mattum
        onLogin({ name: found.name, role: found.role });
      } else {
        // Generic message (username thappaa, password thappaa nu solla koodathu)
        setError("Invalid username or password");
        setBusy(false);
      }
    }, 600);
  };

  const inp =
    "w-full border border-input-line rounded-lg pl-10 pr-3 py-2.5 text-sm bg-input-bg focus:outline-none focus:border-focus focus:ring-2 focus:ring-focus-ring transition";

  return (
    <div className="login-screen min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm backdrop-blur-sm rounded-2xl shadow-2xl p-8"
      >
        <div className="flex items-center justify-center gap-2 mb-6 text-side-bg">
          <BookOpen size={34} className="text-logo-icon" strokeWidth={2.2} />
          <div className="leading-tight">
            <p className="font-bold text-lg">School Management</p>
          </div>
        </div>

        <label className="block text-xs font-semibold text-black mb-1">Username</label>
        <div className="relative mb-4">
          <UserIcon size={16} className="absolute left-3 top-3 text-hint" />
          <input
            required
            autoFocus
            maxLength={50}
            className={inp}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />
        </div>

        <label className="block text-xs font-semibold text-black mb-1">Password</label>
        <div className="relative mb-4">
          <Lock size={16} className="absolute left-3 top-3 text-hint" />
          <input
            required
            maxLength={100}
            type={show ? "text" : "password"}
            className={`${inp} pr-10`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-2.5 text-hint hover:text-body transition"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p role="alert" className="flex items-center gap-2 text-sm text-bad mb-4">
            <AlertCircle size={16} /> {error}
          </p>
        )}

        <button
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text font-semibold py-2.5 rounded-lg transition active:scale-95 disabled:opacity-60"
        >
          {busy && <Loader2 size={16} className="animate-spin" />}
          {busy ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const authed = useSelector((s) => s.auth.isAuthenticated);
  const themeMode = useSelector((s) => s.theme.mode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", themeMode === "dark");
  }, [themeMode]);

  // Login illa na -> /login, login aagirundha /login or /dashboard na -> "/"
  useEffect(() => {
    const path = window.location.pathname;
    if (!authed && path !== "/login") {
      window.history.replaceState(null, "", "/login");
    } else if (authed && (path === "/login" || path === "/dashboard")) {
      window.history.replaceState(null, "", "/");
    }
  }, [authed]);

  if (!authed) {
    return <LoginPage onLogin={(user) => dispatch(loginSuccess(user))} />;
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-page" />}>
      <Shell />
    </Suspense>
  );
}