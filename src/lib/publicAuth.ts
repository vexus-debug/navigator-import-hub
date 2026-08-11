// LocalStorage-backed auth for the public-facing IDLS website.
const USERS_KEY = "idls.public.users";
const SESSION_KEY = "idls.public.session";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: "patient" | "clinician";
  createdAt: string;
};

type StoredUser = PublicUser & { password: string };

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getUsers(): StoredUser[] {
  return read<StoredUser[]>(USERS_KEY, []);
}

export function getSessionUser(): PublicUser | null {
  return read<PublicUser | null>(SESSION_KEY, null);
}

export function registerUser(input: {
  name: string;
  email: string;
  phone?: string;
  role: "patient" | "clinician";
  password: string;
}): PublicUser {
  const users = getUsers();
  const email = input.email.trim().toLowerCase();
  if (users.some((u) => u.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email,
    phone: input.phone?.trim(),
    role: input.role,
    password: input.password,
    createdAt: new Date().toISOString(),
  };
  write(USERS_KEY, [...users, user]);
  const { password: _pw, ...safe } = user;
  write(SESSION_KEY, safe);
  return safe;
}

export function loginUser(email: string, password: string): PublicUser {
  const users = getUsers();
  const found = users.find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password,
  );
  if (!found) throw new Error("Invalid email or password.");
  const { password: _pw, ...safe } = found;
  write(SESSION_KEY, safe);
  return safe;
}

export function logoutUser() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}
