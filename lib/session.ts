import { auth } from "@/auth";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Bu işlem için yönetici yetkisi gerekiyor.");
  }
  return session.user;
}

export async function requireMember() {
  const session = await auth();
  if (!session?.user || session.user.role !== "MEMBER") {
    throw new Error("Bu işlem için üye girişi gerekiyor.");
  }
  return session.user;
}
