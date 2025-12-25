import fs from "fs";
import path from "path";
import parseCSV from "./csv";

export type User = { email: string; password: string; role?: string };

let cachedUsers: User[] | null = null;

export function loadUsersFromCSV(): User[] {
  if (cachedUsers) return cachedUsers;

  try {
    const csvPath = path.join(process.cwd(), "data", "users.csv");
    const text = fs.readFileSync(csvPath, "utf-8");
    const parsed = parseCSV(text);

    const users: User[] = parsed
      .map((r) => ({
        email: (r.email || "").trim(),
        password: (r.password || "").trim(),
        role: (r.role || "").trim(),
      }))
      .filter((u) => u.email && u.password);

    cachedUsers = users;
    return users;
  } catch (e) {
    console.error("Failed to load users.csv", e);
    return [];
  }
}

export function authenticateUser(email: string, password: string): User | null {
  const users = loadUsersFromCSV();
  const user = users.find((u) => u.email === email && u.password === password);
  return user || null;
}

export function getAllUsers(): Omit<User, "password">[] {
  const users = loadUsersFromCSV();
  return users.map(({ password, ...user }) => user);
}
