import { useMemo } from "react";
import {
  Users, GraduationCap, UserCheck, CheckCircle2, BarChart3, PieChart, Loader2, ArrowRight, Inbox,
} from "lucide-react";
import { Avatar, CountUp, ErrorBox, SkeletonRows, StateBox } from "./ui";
import { BADGE, ROLE_STYLE, ROLES, fullName } from "./utils";


const MONTHS = [
  ["Jun", 40], ["Jul", 65], ["Aug", 55],
  ["Sep", 80], ["Oct", 70], ["Nov", 92],
];

const GRID_LINES = [0, 20, 40, 60, 80, 100];


function SchoolArt() {
  return (
    <svg viewBox="0 0 200 150" className="w-40 md:w-52 shrink-0" aria-hidden="true">
      <ellipse cx="100" cy="140" rx="95" ry="7" fill="#bfe9dc" />

      {/* trees */}
      <rect x="14" y="112" width="6" height="26" fill="#8b5a2b" />
      <circle cx="17" cy="100" r="17" fill="#34a853" />
      <rect x="180" y="112" width="6" height="26" fill="#8b5a2b" />
      <circle cx="183" cy="100" r="17" fill="#34a853" />

      {/* side wings */}
      <rect x="34" y="92" width="44" height="46" fill="#fbd38d" />
      <rect x="122" y="92" width="44" height="46" fill="#fbd38d" />
      <rect x="28" y="84" width="56" height="10" fill="#f97316" />
      <rect x="116" y="84" width="56" height="10" fill="#f97316" />

      {/* main building */}
      <rect x="70" y="68" width="60" height="70" fill="#fde3b0" />
      <polygon points="62,70 100,40 138,70" fill="#f97316" />

      {/* flag */}
      <line x1="100" y1="40" x2="100" y2="20" stroke="#6b7280" strokeWidth="2" />
      <rect x="100" y="20" width="12" height="8" fill="#ef233c" />

      {/* clock */}
      <circle cx="100" cy="58" r="8" fill="#ffffff" stroke="#8b5a2b" strokeWidth="2" />
      <line x1="100" y1="58" x2="100" y2="53" stroke="#8b5a2b" strokeWidth="1.5" />
      <line x1="100" y1="58" x2="104" y2="58" stroke="#8b5a2b" strokeWidth="1.5" />

      {/* door + windows */}
      <rect x="91" y="108" width="18" height="30" fill="#8b4a1c" />
      <rect x="78" y="80" width="12" height="14" fill="#3b82f6" />
      <rect x="110" y="80" width="12" height="14" fill="#3b82f6" />
      <rect x="78" y="106" width="10" height="14" fill="#3b82f6" />
      <rect x="112" y="106" width="10" height="14" fill="#3b82f6" />
      <rect x="44" y="104" width="12" height="14" fill="#3b82f6" />
      <rect x="144" y="104" width="12" height="14" fill="#3b82f6" />
    </svg>
  );
}

export default function Overview({ users, loading, error, errorObj, retrying, onRetry, userName, onAll }) {
  
  const stats = useMemo(() => {
    const s = { student: 0, teacher: 0, admin: 0, active: 0 };
    for (const u of users) {
      s[u.role]++;
      if (u.status === "Active") s.active++;
    }
    return s;
  }, [users]);

  const total = users.length || 1;
  const box = "bg-card border border-line rounded-xl shadow-sm";

  // Modhal load fail aana (data illa) full dashboard-ku badhula error mattum kaattrom
  if (error && !loading && users.length === 0) {
    return (
      <div className={box}>
        <ErrorBox error={errorObj} onRetry={onRetry} retrying={retrying} />
      </div>
    );
  }

  
  const cards = [
    ["Total Users", users.length, Users, "border-stat1", "text-stat1"],
    ["Students", stats.student, GraduationCap, "border-stat2", "text-stat2"],
    ["Teachers", stats.teacher, UserCheck, "border-stat3", "text-stat3"],
    ["Active", stats.active, CheckCircle2, "border-stat4", "fill-stat4 text-white"],
  ];

  const dist = [
    ["Students", stats.student, "bg-dist-student"],
    ["Teachers", stats.teacher, "bg-dist-teacher"],
    ["Admins", stats.admin, "bg-dist-admin"],
  ];

  return (
    <div className="space-y-6">

      
      <div className="welcome-banner">
        <div className="max-w-xl">
          <p className="welcome-tag mb-2">School Management</p>

          <h2 className="mb-3">
            Welcome back, {userName} <span className="wave">👋</span>
          </h2>

          <p className="welcome-text">
            Manage your students, teachers and school activities
            from one place.
          </p>
        </div>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map(([l, v, I, b, t], i) => (
          <div
            key={l}
            style={{ animationDelay: `${i * 90}ms` }}
            className={`${box} border-l-4 ${b} p-5 flex items-center justify-between fade-up`}
          >
            <div>
              <p className="text-base font-medium text-muted">{l}</p>
              <div className="text-4xl font-bold text-stat-num">
                {loading ? (
                  <div className="skeleton h-9 w-16 mt-1" />
                ) : error ? (
                  "--"
                ) : (
                  <CountUp to={v} />
                )}
              </div>
            </div>

            <I size={44} className={t} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6">

        
        <div className={`${box} p-5`}>
          <h3 className="font-bold text-heading text-lg mb-5 flex items-center gap-2">
            <BarChart3 size={20} />
            Monthly Admissions
            <span className="text-sm font-normal text-hint">(sample data)</span>
          </h3>

          <div className="relative h-44 ml-9 mt-3 border-l border-b border-line">
            {GRID_LINES.map((n) => (
              <div
                key={n}
                style={{ bottom: `${n}%` }}
                className="absolute left-0 right-0 border-t border-dashed border-line-soft"
              >
                <span className="absolute -left-9 -top-2.5 w-7 text-right text-xs text-muted">
                  {n}
                </span>
              </div>
            ))}

            <div className="absolute inset-0 flex items-end justify-around px-2">
              {MONTHS.map(([m, v], i) => (
                <div
                  key={m}
                  className="relative w-10 md:w-14 bg-bar hover:bg-bar-hover transition-colors grow-y"
                  style={{ height: `${v}%`, animationDelay: `${i * 100}ms` }}
                >
                  <span className="absolute -top-5 left-0 right-0 text-center text-sm text-muted">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-around px-2 ml-9 mt-2">
            {MONTHS.map(([m]) => (
              <span key={m} className="w-10 md:w-14 text-center text-sm text-muted">
                {m}
              </span>
            ))}
          </div>
        </div>

       
        <div className={`${box} p-5`}>
          <h3 className="font-bold text-heading text-lg mb-8 flex items-center gap-2">
            <PieChart size={20} />
            User Distribution
          </h3>

          <div className="space-y-7">
            {dist.map(([l, v, c], i) => (
              <div key={l} className="flex items-center gap-4">
                <span className="w-20 text-sm">{l}</span>
                <span className="w-6 text-right font-semibold">{v}</span>

                <div className="flex-1 h-2.5 bg-track rounded-full overflow-hidden">
                  <div
                    className={`h-2.5 rounded-full ${c} grow-x`}
                    style={{
                      width: `${(v / total) * 100}%`,
                      animationDelay: `${i * 150}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">

        <div className={`${box} p-5`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-heading text-lg flex items-center gap-2">
              <Users size={20} />
              Recent Users
              {loading && <Loader2 size={18} className="animate-spin text-link" />}
            </h3>

            <button
              onClick={onAll}
              className="flex items-center gap-1 text-sm text-link font-semibold hover:text-link-hover transition"
            >
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="overflow-x-auto">
            {error && !loading ? (
              <ErrorBox error={errorObj} onRetry={onRetry} retrying={retrying} />
            ) : !loading && users.length === 0 ? (
              <StateBox
                icon={Inbox}
                title="No users found."
                hint="Add your first user from the All Users page."
              />
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-soft">
                  <tr className="text-left text-heading">
                    <th className="px-4 py-2.5 font-semibold">Name</th>
                    <th className="px-4 py-2.5 font-semibold hidden md:table-cell">Email</th>
                    <th className="px-4 py-2.5 font-semibold">Role</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <SkeletonRows rows={3} cols={3} />
                  ) : (
                    users.slice(0, 3).map((u, i) => (
                      <tr
                        key={u.id}
                        style={{ animationDelay: `${i * 70}ms` }}
                        className="border-b border-line-soft last:border-0 fade-up hover:bg-row-hover transition"
                      >
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-3">
                            <Avatar u={u} />
                            {fullName(u)}
                          </div>
                        </td>
                        <td className="px-4 py-2.5 hidden md:table-cell">{u.email}</td>
                        <td className="px-4 py-2.5">
                          <span className={`${BADGE} ${ROLE_STYLE[u.role]}`}>{ROLES[u.role]}</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[#c9eadf] bg-[#e3f7f0] p-5 flex items-center justify-around gap-4">
          <SchoolArt />

          <p className="text-2xl md:text-3xl font-bold text-[#0f3d33] leading-snug">
            Better Education
            <br />
            Brighter Future
          </p>
        </div>
      </div>
    </div>
  );
}