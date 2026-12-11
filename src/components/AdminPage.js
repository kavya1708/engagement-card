import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Loader2, LogIn, LogOut, Trash2 } from "lucide-react";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem("adminToken") || "");
  const [passcode, setPasscode] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState({ total: 0, attending: 0, remote: 0, items: [] });

  const load = async (t) => {
    try {
      const { data: d } = await axios.get(`${API}/admin/rsvps`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      setData(d);
    } catch (e) {
      if (e.response?.status === 401) {
        sessionStorage.removeItem("adminToken");
        setToken("");
        toast.error("Session expired — sign in again");
      } else {
        toast.error("Could not load replies");
      }
    }
  };

  useEffect(() => {
    if (token) load(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      toast.error("Enter the passcode");
      return;
    }
    setBusy(true);
    try {
      const { data: d } = await axios.post(`${API}/admin/login`, { passcode: passcode.trim() });
      sessionStorage.setItem("adminToken", d.token);
      setToken(d.token);
      setPasscode("");
      await load(d.token);
    } catch (e2) {
      toast.error(e2.response?.status === 401 ? "Wrong passcode" : "Could not sign in");
    } finally {
      setBusy(false);
    }
  };

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    setToken("");
    setData({ total: 0, attending: 0, remote: 0, items: [] });
  };

  const remove = async (id) => {
    try {
      await axios.delete(`${API}/admin/rsvps/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Reply removed");
      await load(token);
    } catch {
      toast.error("Could not remove reply");
    }
  };

  const fmt = (iso) => {
    try {
      return new Date(iso).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const stats = [
    ["Total replies", data.total, "admin-stat-total"],
    ["Attending", data.attending, "admin-stat-attending"],
    ["From afar", data.remote, "admin-stat-remote"],
  ];

  return (
    <div className="min-h-screen bg-ink px-6 py-12 text-ivory">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            data-testid="admin-back-link"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-mist/70 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to card
          </Link>
          {token && (
            <button
              type="button"
              onClick={logout}
              data-testid="admin-logout-button"
              className="hairline inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-mist transition-colors hover:border-gold/50 hover:text-gold"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          )}
        </div>

        <h1 className="mt-8 font-display text-2xl font-bold gold-text sm:text-3xl">RSVP Dashboard</h1>
        <p className="mt-2 font-serif text-lg italic text-mist">Dwij &amp; Pushti · Engagement Ceremony</p>

        {!token ? (
          <form onSubmit={login} data-testid="admin-login-form" className="hairline glass mx-auto mt-10 max-w-sm rounded-3xl p-7">
            <label
              htmlFor="admin-passcode"
              className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-mist/75"
            >
              Admin passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              data-testid="admin-passcode-input"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode"
              className="hairline mt-3 w-full rounded-xl bg-jade-900/70 px-4 py-3.5 text-ivory outline-none transition-colors placeholder:text-dim/70 focus:border-gold/60"
            />
            <button
              type="submit"
              disabled={busy}
              data-testid="admin-login-button"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-light via-gold-rich to-gold px-8 py-3.5 font-display text-xs font-bold uppercase tracking-[0.25em] text-ink transition-all duration-300 hover:brightness-110 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
              {busy ? "Checking…" : "Open dashboard"}
            </button>
          </form>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
              {stats.map(([label, value, tid]) => (
                <div key={tid} data-testid={tid} className="hairline rounded-2xl bg-jade-800/60 p-4 text-center sm:p-6">
                  <p className="font-display text-2xl font-bold gold-text sm:text-4xl">{value}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-mist/70 sm:text-[11px]">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {data.items.length === 0 && (
                <p className="hairline rounded-2xl bg-jade-800/50 p-6 text-center font-serif italic text-mist">
                  No replies yet — share the card with your guests.
                </p>
              )}
              {data.items.map((r) => (
                <div key={r.id} data-testid="admin-rsvp-row" className="hairline rounded-2xl bg-jade-800/50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-bold text-ivory">{r.name}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-gold/85">
                        {r.attendance === "attending" ? "Joyfully Accepting" : "Wishes from afar"} · {fmt(r.created_at)}
                      </p>
                      {r.wishes && (
                        <p className="mt-2 font-serif text-lg italic leading-relaxed text-ivory/90">
                          &ldquo;{r.wishes}&rdquo;
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      data-testid="admin-delete-button"
                      aria-label={`Remove reply from ${r.name}`}
                      className="shrink-0 rounded-full p-2 text-dim transition-colors hover:bg-vermilion/20 hover:text-vermilion"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
