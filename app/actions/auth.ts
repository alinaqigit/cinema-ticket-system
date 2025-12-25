"use server";

import { cookies } from "next/headers";
import { authenticateUser, getAllUsers } from "@/lib/auth";

export async function loginAction(email: string, password: string) {
  const user = authenticateUser(email, password);

  if (user) {
    const cookieStore = await cookies();
    // Store user session (password excluded)
    const { password: _, ...userWithoutPassword } = user;
    cookieStore.set("user_session", JSON.stringify(userWithoutPassword), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return { success: true, user: userWithoutPassword };
  }

  return { success: false, error: "Invalid email or password" };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("user_session");
  return { success: true };
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const session = cookieStore.get("user_session");

  if (session?.value) {
    try {
      return JSON.parse(session.value);
    } catch {
      return null;
    }
  }

  return null;
}

export async function getAvailableUsers() {
  return getAllUsers();
}
