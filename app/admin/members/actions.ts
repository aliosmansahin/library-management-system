"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export async function createMember(formData: FormData) {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || password.length < 6) {
    throw new Error("Ad, e-posta ve en az 6 karakterlik şifre gerekli.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: { name, email, passwordHash, role: "MEMBER" },
  });

  revalidatePath("/admin/members");
  redirect("/admin/members");
}

export async function deleteMember(memberId: string) {
  await requireAdmin();

  const activeLoan = await prisma.loan.findFirst({
    where: { userId: memberId, status: "ACTIVE" },
  });
  if (activeLoan) {
    throw new Error("Bu üyenin üzerinde aktif ödünç kitap olduğu için silinemez.");
  }

  await prisma.loan.deleteMany({ where: { userId: memberId } });
  await prisma.user.delete({ where: { id: memberId } });

  revalidatePath("/admin/members");
}
