import { useEffect, useRef } from "react";
import { AlertCircle, Loader2, Lock, RefreshCw, X } from "lucide-react";
import { AVATAR, getErrorMessage } from "./utils";


export function StateBox({ icon: I, tone = "empty", title, hint, action }) {
  const bad = tone === "error";
  return (
    <div
      role={bad ? "alert" : undefined}
      className="flex flex-col items-center justify-center text-center px-4 py-12 fade-up"
    >
      <I size={40} className={`mb-3 ${bad ? "text-bad" : "text-hint"}`} />
      <p className={`font-semibold text-lg ${bad ? "text-bad" : "text-heading"}`}>{title}</p>
      {hint && <p className="text-sm text-muted mt-1 max-w-sm">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function RetryButton({ onClick, busy }) {
  return (
    <button
      onClick={onClick}
      disabled={busy}
      className="inline-flex items-center gap-2 bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text text-sm px-4 py-2 rounded transition active:scale-95 disabled:opacity-60"
    >
      <RefreshCw size={14} className={busy ? "animate-spin" : ""} />
      Try Again
    </button>
  );
}

export function ErrorBox({ error, onRetry, retrying }) {
 
  const denied = error?.status === 401 || error?.status === 403;
  return (
    <StateBox
      tone="error"
      icon={denied ? Lock : AlertCircle}
      title={getErrorMessage(error)}
      action={!denied && <RetryButton onClick={onRetry} busy={retrying} />}
    />
  );
}

export function SkeletonRows({ rows = 5, cols = 7 }) {
  return Array.from({ length: rows }).map((_, r) => (
    <tr key={r} className="border-b border-line-soft" aria-hidden="true">
      {Array.from({ length: cols }).map((_, c) => (
        <td key={c} className="px-4 py-3">
          <div className={`skeleton h-4 ${c === 1 ? "w-32" : "w-20"}`} />
        </td>
      ))}
    </tr>
  ));
}

export function LoadingNote({ text = "Loading..." }) {
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-4 text-sm text-muted">
      <Loader2 size={20} className="animate-spin text-link" />
      {text}
    </div>
  );
}

export function Avatar({ u, size = "w-9 h-9 text-sm" }) {
  return (
    <div className={`${size} ${AVATAR[u.id % AVATAR.length]} rounded-full text-white font-semibold flex items-center justify-center shrink-0`}>
      {u.firstName[0]}
    </div>
  );
}

export function CountUp({ to }) {
  
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 700, 1);
      el.textContent = Math.round(to * p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);

  return <span ref={ref}>0</span>;
}


export function Modal({ title, onClose, children }) {
  
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const h = (e) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 fade-up"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-xl w-full max-w-lg shadow-xl border-t-4 border-modal-line pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-line-soft">
          <h2 className="font-bold text-lg text-title">{title}</h2>

          <button
            aria-label="Close"
            onClick={onClose}
            className="text-close hover:text-close-hover hover:rotate-90 transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}