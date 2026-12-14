
import { MALE, FEMALE, SUBJECTS, CLASSES } from "./utils";

const SURNAMES = ["Kumar", "Raj", "Devi", "Selvam", "Murugan", "Lakshmi", "Babu", "Nathan", "Priya", "Ganesh", "Rani", "Kannan"];

export function makeLargeUsers(n) {
  const teacherCount = Math.round(n * 0.08);

  return Array.from({ length: n }, (_, i) => {
    const id = i + 1;
    const male = id % 2 === 0;
    const names = male ? MALE : FEMALE;
    const first = names[(id * 7) % names.length];
    const last = SURNAMES[(id * 5) % SURNAMES.length];
    const role = i === 0 ? "admin" : i <= teacherCount ? "teacher" : "student";

    return {
      id,
      firstName: i === 0 ? "Dhinaka" : `${first} ${last}`,
      gender: male ? "male" : "female",
      email: i === 0 ? "dhinaka@schooldesk.in" : `${first}.${last}${id}@gmail.com`.toLowerCase(),
      phone: `+91 9${String((id * 7919 * 13) % 1000000000).padStart(9, "0")}`,
      age: 6 + (id % 50),
      role,
      detail:
        role === "admin"
          ? "Administration"
          : role === "teacher"
          ? SUBJECTS[id % SUBJECTS.length]
          : CLASSES[id % CLASSES.length],
      status: id % 6 === 0 ? "Inactive" : "Active",
    };
  });
}