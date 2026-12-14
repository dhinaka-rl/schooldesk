import { useEffect, useState } from "react";

export const API = "https://dummyjson.com/users";
export const TOTAL_USERS = 208; 
export const TEACHERS = 25;
export const LARGE_COUNT = 2000; 


export const USERS_URL = `${API}?limit=${TOTAL_USERS}&select=id,gender,age`;

/*
  TEST_MODE: Task 10 states-a test panna indha oru line-a mattum maathunga.
    "off"     -> normal (real API)
    "empty"   -> "No users found." kaattum
    "403"     -> permission error (Try Again illa)
    "500"     -> server error (Try Again irukku)
    "network" -> network error (Try Again irukku)
    "slow"    -> 3 second loading skeleton, appuram real data
    "large"   -> 2000 fake users (Task 11: large dataset test)
  Test mudinja piragu kandippa "off" nu vachidunga.
*/
export const TEST_MODE = "off";


// utils.js
export const USERS = [
  { username: "admin",   password: "admin123",   name: "Dhinaka", role: "Admin" },
  { username: "teacher", password: "teacher123", name: "Teacher", role: "Teacher" },
];
export const ROLES = {
  admin: "Admin",
  teacher: "Teacher",
  student: "Student",
};

export const ROLE_STYLE = {
  admin: "bg-admin-bg text-admin-text border-admin-line",
  teacher: "bg-teacher-bg text-teacher-text border-teacher-line",
  student: "bg-student-bg text-student-text border-student-line",
};

export const BADGE = "text-xs px-3 py-0.5 rounded-full border font-medium";

export const AVATAR = ["bg-av1", "bg-av2", "bg-av3", "bg-av4", "bg-av5", "bg-av6"];

export const MALE = ["Hari", "Arun", "Vijay", "Suresh", "Ramesh", "Gopal", "Mani", "Siva", "Dinesh", "Prakash", "Naveen"];
export const FEMALE = ["Priya", "Divya", "Kavya", "Meena", "Lakshmi", "Anitha", "Deepa", "Nithya", "Swathi", "Revathi", "Sangeetha"];

export const SUBJECTS = ["Maths", "Science", "English", "Tamil", "Social", "Computer"];
export const CLASSES = ["Class 6-A", "Class 7-B", "Class 8-A", "Class 9-C", "Class 10-A", "Class 12-B"];

export function toSchoolUser(u, i) {
  const male = u.gender === "male";
  const firsts = male ? MALE : FEMALE;

  const first = firsts[(u.id * 7) % firsts.length];

  const role = i === 0 ? "admin" : i <= TEACHERS ? "teacher" : "student";

  const detail =
    role === "admin"
      ? "Administration"
      : role === "teacher"
      ? SUBJECTS[u.id % SUBJECTS.length]
      : CLASSES[u.id % CLASSES.length];

  return {
    id: u.id,
    firstName: i === 0 ? "Dhinaka" : first,
    gender: i === 0 ? "male" : u.gender,
    email: i === 0 ? "dhinaka@schooldesk.in" : `${first}${u.id}@gmail.com`.toLowerCase(),
    phone: `+91 9${String((u.id * 7919 * 13) % 1000000000).padStart(9, "0")}`,
    age: u.age,
    role,
    detail,
    status: u.id % 6 === 0 ? "Inactive" : "Active",
  };
}

export const fullName = (u) => u.firstName;

export async function request(url, opts) {
  let res;
  try {
    res = await fetch(url, opts);
  } catch (e) {
    
    if (e?.name === "AbortError") throw e;
    const err = new Error("Network error");
    err.network = true;
    throw err;
  }
  if (!res.ok) {
    const err = new Error("Request failed");
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export function getErrorMessage(error) {
  if (error?.network) return "Network error. Please check your internet connection.";
  switch (error?.status) {
    case 401: return "Your session has expired. Please log in again.";
    case 403: return "You don't have permission to view this.";
    case 404: return "The requested data was not found.";
    default:
      return error?.status >= 500
        ? "Something went wrong on our server. Please try again."
        : "Something went wrong. Please try again.";
  }
}

export const JSON_HEADERS = { "Content-Type": "application/json" };


export const isRemote = (id) => id <= 208 && TEST_MODE !== "large";

export const EMPTY_USER = {
  firstName: "",
  email: "",
  phone: "",
  age: "",
  gender: "male",
  role: "student",
  detail: "",
  status: "Active",
};



export const VIEWS = ["dashboard", "all", "student", "teacher"];
export const SIZES = [5, 10, 25, 50, 100];
export const SORT_KEYS = ["id", "firstName", "email", "age", "role", "detail", "status"];


export const collator = new Intl.Collator();

 

export function useDebounce(value, delay = 300) {
  const [v, setV] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => {
      setV(value);
    }, delay);

    return () => clearTimeout(t);
  }, [value, delay]);

  return value === "" ? "" : v;
}

export function readParams() {
  const p = new URLSearchParams(window.location.search);
  const pick = (k, allowed, d) => (allowed.includes(p.get(k)) ? p.get(k) : d);
  const num = (k) => {
    const n = parseInt(p.get(k), 10);
    return n > 0 ? n : 0;
  };

  return {
    q: p.get("q") || "",
    role: pick("role", ["student", "teacher", "admin"], "all"),
    gender: pick("gender", ["male", "female"], "all"),
    status: pick("status", ["Active", "Inactive"], "all"),
    sortKey: pick("sort", SORT_KEYS, "firstName"),
    dir: p.get("dir") === "desc" ? "desc" : "asc",
    page: num("page") || 1,
    size: num("size"),
  };
}


export function pageItems(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const set = new Set([1, total, cur - 1, cur, cur + 1]);
  if (cur <= 3) [2, 3, 4].forEach((n) => set.add(n));
  if (cur >= total - 2) [total - 3, total - 2, total - 1].forEach((n) => set.add(n));

  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push(`gap-${n}`);
    out.push(n);
  });
  return out;
}