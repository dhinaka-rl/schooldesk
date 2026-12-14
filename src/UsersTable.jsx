import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search, Plus, Eye, Pencil, Trash2, X, ChevronUp, ChevronDown, Inbox, RotateCcw, ArrowDownUp,
} from "lucide-react";
import { setPageSize } from "./store/uiSlice";
import { Avatar, ErrorBox, LoadingNote, SkeletonRows, StateBox } from "./ui";
import {
  BADGE, ROLE_STYLE, ROLES, SIZES, collator, fullName, pageItems, readParams, useDebounce,
} from "./utils";

const ICON_BTN = "p-1.5 rounded transition hover:scale-110";

const SELECT_CLASS =
  "border border-input-line rounded px-3 py-2 text-sm bg-input-bg focus:outline-none focus:border-focus focus:ring-2 focus:ring-focus-ring transition";

function Th({ k, sort, onSort, children }) {
  return (
    <th
      onClick={() => onSort(k)}
      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-th-text cursor-pointer select-none hover:text-th-hover transition"
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {sort.key === k &&
          (sort.dir === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
      </span>
    </th>
  );
}


const UserRow = memo(function UserRow({ u, i, onView, onEdit, onDelete }) {
  return (
    <tr
      style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
      className="border-b border-line-soft odd:bg-row-odd even:bg-row-even hover:bg-row-hover transition-colors fade-up"
    >
      <td className="px-4 py-3 text-muted">{u.id}</td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar u={u} />
          <span className="font-medium">{fullName(u)}</span>
        </div>
      </td>

      <td className="px-4 py-3 text-muted">{u.email}</td>

      <td className="px-4 py-3">
        <span className={`${BADGE} ${ROLE_STYLE[u.role]}`}>{ROLES[u.role]}</span>
      </td>

      <td className="px-4 py-3">{u.detail}</td>

      <td className="px-4 py-3">
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            u.status === "Active"
              ? "bg-active-bg text-active-text"
              : "bg-inactive-bg text-inactive-text"
          }`}
        >
          {u.status}
        </span>
      </td>

      <td className="px-4 py-3">
        <div className="flex gap-1">
          <button
            aria-label="View user"
            title="View"
            onClick={() => onView(u)}
            className={`${ICON_BTN} text-act-view hover:bg-act-view-bg`}
          >
            <Eye size={16} />
          </button>

          <button
            aria-label="Edit user"
            title="Edit"
            onClick={() => onEdit(u)}
            className={`${ICON_BTN} text-act-edit hover:bg-act-edit-bg`}
          >
            <Pencil size={16} />
          </button>

          <button
            aria-label="Delete user"
            title="Delete"
            onClick={() => onDelete(u)}
            className={`${ICON_BTN} text-act-delete hover:bg-act-delete-bg`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
});

function UsersTable({
  users, loading, error, errorObj, retrying, onRetry,
  fixedRole, onAdd, onView, onEdit, onDelete,
}) {
  
  const dispatch = useDispatch();
  const pageSize = useSelector((s) => s.ui.preferences.pageSize);

 
  const [init] = useState(readParams);
  const [search, setSearch] = useState(init.q);
  const [gender, setGender] = useState(init.gender);
  const [status, setStatus] = useState(init.status);
  const [role, setRole] = useState(fixedRole ? "all" : init.role);
  const [sort, setSort] = useState({ key: init.sortKey, dir: init.dir });
  const [pg, setPg] = useState(init.page);

  
  const debouncedSearch = useDebounce(search, 300);

 
  
 useEffect(() => {
  if (
    init.size &&
    SIZES.includes(init.size) &&
    init.size !== pageSize
  ) {
    dispatch(setPageSize(init.size));
  }
}, [dispatch, init.size, pageSize]);
  const baseCount = fixedRole ? users.filter((u) => u.role === fixedRole).length : users.length;

 
  const list = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    const l = users.filter(
      (u) =>
        (!fixedRole || u.role === fixedRole) &&
        (fixedRole || role === "all" || u.role === role) &&
        (gender === "all" || u.gender === gender) &&
        (status === "all" || u.status === status) &&
        (!q || `${fullName(u)} ${u.email}`.toLowerCase().includes(q))
    );

    return l.sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];

      const c = typeof x === "number" ? x - y : collator.compare(String(x), String(y));

      return (sort.dir === "asc" ? c : -c) || a.id - b.id;
    });
  }, [users, fixedRole, role, gender, status, debouncedSearch, sort]);

 
  const filterKey = `${debouncedSearch}|${gender}|${status}|${role}`;
  const prevKey = useRef(filterKey);
  useEffect(() => {
    if (prevKey.current !== filterKey) {
      prevKey.current = filterKey;
      setPg(1);
    }
  }, [filterKey]);

  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(pg, pages);
  const rows = list.slice((current - 1) * pageSize, current * pageSize);

  
  useEffect(() => {
    if (loading) return;

    const view = new URLSearchParams(window.location.search).get("view");
    const p = new URLSearchParams();
    if (view) p.set("view", view);

    const q = debouncedSearch.trim();
    if (q) p.set("q", q);
    if (!fixedRole && role !== "all") p.set("role", role);
    if (gender !== "all") p.set("gender", gender);
    if (status !== "all") p.set("status", status);
    if (sort.key !== "firstName") p.set("sort", sort.key);
    if (sort.dir !== "asc") p.set("dir", sort.dir);
    if (current > 1) p.set("page", String(current));
    p.set("size", String(pageSize));

    const qs = p.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  }, [loading, debouncedSearch, role, gender, status, sort, current, pageSize, fixedRole]);

  const toggle = (key) => {
    setSort((s) => ({
      key,
      dir: s.key === key && s.dir === "asc" ? "desc" : "asc",
    }));
    setPg(1);
  };

  const activeCount = [
    search.trim(),
    gender !== "all",
    status !== "all",
    !fixedRole && role !== "all",
  ].filter(Boolean).length;

  const hasFilter = activeCount > 0;
  const sortChanged = sort.key !== "firstName" || sort.dir !== "asc";
  const canClear = hasFilter || sortChanged;

 
  const clearFilters = () => {
    setSearch("");
    setGender("all");
    setStatus("all");
    setRole("all");
    setSort({ key: "firstName", dir: "asc" });
    setPg(1);
  };

  const emptyTitle =
    fixedRole === "student" ? "No students found."
    : fixedRole === "teacher" ? "No teachers found."
    : "No users found.";

  
  const handleAdd = () => onAdd(fixedRole === "teacher" ? "teacher" : "student");

  const from = list.length === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(current * pageSize, list.length);
  const sizeOptions = SIZES.includes(pageSize)
    ? SIZES
    : [...SIZES, pageSize].sort((a, b) => a - b);

  return (
    <div className="bg-card border border-line rounded-xl shadow-sm">

      <div className="p-4 border-b border-line flex flex-col gap-3">
        <div className="flex flex-nowrap items-center gap-3 w-full overflow-x-auto py-1 px-1 -mx-1">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={16} className="absolute left-3 top-2.5 text-hint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              aria-label="Search users"
              className={`${SELECT_CLASS} pl-9 pr-8 w-full`}
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-2 top-2.5 text-hint hover:text-body transition"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {!fixedRole && (
            <select
              aria-label="Filter by role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={`${SELECT_CLASS} shrink-0`}
            >
              <option value="all">All Roles</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          )}

          <select
            aria-label="Filter by gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className={`${SELECT_CLASS} shrink-0`}
          >
            <option value="all">All Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${SELECT_CLASS} shrink-0`}
          >
            <option value="all">All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          
          <div className="sorting-box shrink-0 whitespace-nowrap">
            <ArrowDownUp size={17} className="sorting-icon" />

            <span className="sorting-label">Sorting</span>

            <select
              aria-label="Sort users"
              value={`${sort.key}:${sort.dir}`}
              onChange={(e) => {
                const [key, dir] = e.target.value.split(":");
                setSort({ key, dir });
                setPg(1);
              }}
              className="sorting-select"
            >
              <option value="firstName:asc">Name (A–Z)</option>
              <option value="firstName:desc">Name (Z–A)</option>
              <option value="email:asc">Email (A–Z)</option>
              <option value="email:desc">Email (Z–A)</option>
              <option value="role:asc">Role (A–Z)</option>
              <option value="role:desc">Role (Z–A)</option>
              <option value="status:asc">Status (A–Z)</option>
              <option value="status:desc">Status (Z–A)</option>
              <option value="id:asc">ID (Low–High)</option>
              <option value="id:desc">ID (High–Low)</option>
              <option value="detail:asc">Class / Subject (A–Z)</option>
              <option value="detail:desc">Class / Subject (Z–A)</option>
            </select>
          </div>

          
          <button
            type="button"
            onClick={clearFilters}
            disabled={!canClear}
            title="Clear search, filters, sorting and return to page 1"
            className="clear-filter-btn shrink-0 whitespace-nowrap"
          >
            <RotateCcw size={16} />
            <span>Clear Filters</span>

            {activeCount > 0 && <span className="clear-filter-count">{activeCount}</span>}
          </button>
        </div>

        <button
          onClick={handleAdd}
          className="self-start whitespace-nowrap flex items-center gap-2 bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text text-sm px-4 py-2 rounded transition active:scale-95"
        >
          <Plus size={16} /> Add User
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-th-bg border-b-2 border-th-line">
            <tr>
              <Th k="id" sort={sort} onSort={toggle}>ID</Th>
              <Th k="firstName" sort={sort} onSort={toggle}>Name</Th>
              <Th k="email" sort={sort} onSort={toggle}>Email</Th>
              <Th k="role" sort={sort} onSort={toggle}>Role</Th>
              <Th k="detail" sort={sort} onSort={toggle}>Class / Subject</Th>
              <Th k="status" sort={sort} onSort={toggle}>Status</Th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-th-text">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <>
                <tr>
                  <td colSpan="7">
                    <LoadingNote text="Loading users..." />
                  </td>
                </tr>
                <SkeletonRows rows={Math.min(pageSize, 10)} />
              </>
            )}

            {error && !loading && (
              <tr>
                <td colSpan="7">
                  <ErrorBox error={errorObj} onRetry={onRetry} retrying={retrying} />
                </td>
              </tr>
            )}

            {!loading && !error && rows.length === 0 && (
              <tr>
                <td colSpan="7">
                  {hasFilter ? (
                    <StateBox
                      icon={Search}
                      title="No search results found."
                      hint="Try a different name or clear the filters."
                      action={
                        <button onClick={clearFilters} className="text-sm font-semibold text-link hover:text-link-hover transition">
                          Clear filters
                        </button>
                      }
                    />
                  ) : (
                    <StateBox
                      icon={Inbox}
                      title={emptyTitle}
                      hint="Added users will show up here."
                      action={
                        <button
                          onClick={handleAdd}
                          className="inline-flex items-center gap-2 bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text text-sm px-4 py-2 rounded transition active:scale-95"
                        >
                          <Plus size={16} /> Add User
                        </button>
                      }
                    />
                  )}
                </td>
              </tr>
            )}

            {rows.map((u, i) => (
              <UserRow key={u.id} u={u} i={i} onView={onView} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 flex flex-wrap gap-3 items-center justify-between text-sm border-t border-line">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-muted" aria-live="polite">
            {list.length === 0
              ? "No users to show"
              : `Showing ${from}-${to} of ${list.length} users`}
            {hasFilter && list.length !== baseCount && ` (filtered from ${baseCount})`}
          </span>

          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => {
              dispatch(setPageSize(Number(e.target.value)));
              setPg(1);
            }}
            className={SELECT_CLASS}
          >
            {sizeOptions.map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1">
          <button
            aria-label="First page"
            disabled={current === 1}
            onClick={() => setPg(1)}
            className="px-2.5 py-1.5 border border-line rounded hover:bg-page-hover disabled:opacity-40 transition"
          >
            &laquo;
          </button>

          <button
            disabled={current === 1}
            onClick={() => setPg(current - 1)}
            className="px-3 py-1.5 border border-line rounded hover:bg-page-hover disabled:opacity-40 transition"
          >
            Prev
          </button>

          {pageItems(current, pages).map((n) =>
            typeof n === "string" ? (
              <span key={n} className="px-1 text-muted select-none">
                ...
              </span>
            ) : (
              <button
                key={n}
                onClick={() => setPg(n)}
                aria-current={n === current ? "page" : undefined}
                className={`min-w-8 h-8 px-1 rounded border transition ${
                  n === current
                    ? "bg-page-active text-page-active-text border-page-active"
                    : "border-line hover:bg-page-hover"
                }`}
              >
                {n}
              </button>
            )
          )}

          <button
            disabled={current === pages}
            onClick={() => setPg(current + 1)}
            className="px-3 py-1.5 border border-line rounded hover:bg-page-hover disabled:opacity-40 transition"
          >
            Next
          </button>

          <button
            aria-label="Last page"
            disabled={current === pages}
            onClick={() => setPg(pages)}
            className="px-2.5 py-1.5 border border-line rounded hover:bg-page-hover disabled:opacity-40 transition"
          >
            &raquo;
          </button>
        </div>
      </div>
    </div>
  );
}


export default memo(UsersTable);