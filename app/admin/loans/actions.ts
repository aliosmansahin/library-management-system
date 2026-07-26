"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export async function createLoan(formData: FormData) {
  await requireAdmin();

  const bookId = String(formData.get("bookId") ?? "");
  const userId = String(formData.get("userId") ?? "");
  const durationDays = Number(formData.get("durationDays"));

  if (!bookId || !userId || !Number.isFinite(durationDays) || durationDays < 1) {
    throw new Error("Lütfen kitap, üye ve geçerli bir ödünç süresi seçin.");
  }

  await prisma.$transaction(async (tx) => {
    const book = await tx.book.findUniqueOrThrow({ where: { id: bookId } });
    if (book.availableCopies < 1) {
      throw new Error("Bu kitabın müsait kopyası kalmadı.");
    }

    const borrowedAt = new Date();
    const dueDate = new Date(borrowedAt);
    dueDate.setDate(dueDate.getDate() + durationDays);

    await tx.loan.create({
      data: { bookId, userId, borrowedAt, dueDate, status: "ACTIVE" },
    });

    await tx.book.update({
      where: { id: bookId },
      data: { availableCopies: { decrement: 1 } },
    });
  });

  revalidatePath("/admin/loans");
  revalidatePath("/admin/books");
}

export async function returnLoan(loanId: string) {
  await requireAdmin();

  await prisma.$transaction(async (tx) => {
    const loan = await tx.loan.findUniqueOrThrow({ where: { id: loanId } });
    if (loan.status !== "ACTIVE") return;

    await tx.loan.update({
      where: { id: loanId },
      data: { status: "RETURNED", returnedAt: new Date() },
    });

    await tx.book.update({
      where: { id: loan.bookId },
      data: { availableCopies: { increment: 1 } },
    });
  });

  revalidatePath("/admin/loans");
  revalidatePath("/admin/books");
}
