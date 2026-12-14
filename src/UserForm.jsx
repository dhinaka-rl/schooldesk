import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Modal } from "./ui";

const INPUT =
  "w-full border border-input-line rounded px-3 py-2 text-sm bg-input-bg focus:outline-none focus:border-focus focus:ring-2 focus:ring-focus-ring transition";

const LABEL = "block text-xs font-medium text-label mb-1";


export default function UserForm({ form, onClose, onSubmit, saving }) {
  const [d, setD] = useState(form.data);

  const set = (k) => (e) => setD((prev) => ({ ...prev, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit(d);
  };

  return (
    <Modal title={form.mode === "create" ? "Add New User" : "Edit User"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">

        <div>
          <label className={LABEL}>Name</label>
          <input required className={INPUT} value={d.firstName} onChange={set("firstName")} />
        </div>

        <div>
          <label className={LABEL}>Email</label>
          <input required type="email" className={INPUT} value={d.email} onChange={set("email")} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL}>Phone</label>
            <input
              required
              pattern="[0-9+ ]{10,15}"
              title="Enter a valid phone number (10-15 digits)"
              className={INPUT}
              value={d.phone}
              onChange={set("phone")}
            />
          </div>

          <div>
            <label className={LABEL}>Age</label>
            <input
              required
              type="number"
              min="5"
              max="100"
              className={INPUT}
              value={d.age}
              onChange={set("age")}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className={LABEL}>Gender</label>
            <select className={INPUT} value={d.gender} onChange={set("gender")}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className={LABEL}>Role</label>
            <select className={INPUT} value={d.role} onChange={set("role")}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className={LABEL}>Status</label>
            <select className={INPUT} value={d.status} onChange={set("status")}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div>
          <label className={LABEL}>
            {d.role === "teacher" ? "Subject" : d.role === "student" ? "Class" : "Department"}
          </label>

          <input
            required
            className={INPUT}
            value={d.detail}
            onChange={set("detail")}
            placeholder={
              d.role === "teacher" ? "Maths" : d.role === "student" ? "Class 10-A" : "Administration"
            }
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm border border-line rounded hover:bg-cancel-hover transition"
          >
            Cancel
          </button>

          <button
            disabled={saving}
            className="px-4 py-2 text-sm bg-btn hover:bg-btn-hover text-btn-text hover:text-btn-hover-text rounded transition disabled:opacity-60 flex items-center gap-2"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            {saving ? "Saving..." : form.mode === "create" ? "Create User" : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}