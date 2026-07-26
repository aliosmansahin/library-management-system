"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { prisma } from "@/lib/prisma";

function parseBookForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const isbn = String(formData.get("isbn") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const totalCopies = Number(formData.get("totalCopies"));

  if (!title || !author || !isbn || !category || !Number.isFinite(totalCopies) || totalCopies < 1) {
    throw new Error("Lütfen tüm alanları geçerli değerlerle doldurun.");
  }

  return { title, author, isbn, category, totalCopies };
}

export async function createBook(formData: FormData) {
  await requireAdmin();
  const data = parseBookForm(formData);

  await prisma.book.create({
    data: { ...data, availableCopies: data.totalCopies },
  });

  revalidatePath("/admin/books");
  redirect("/admin/books");
}

export async function updateBook(bookId: string, formData: FormData) {
  await requireAdmin();
  const data = parseBookForm(formData);

  const existing = await prisma.book.findUniqueOrThrow({ where: { id: bookId } });
  const borrowedCopies = existing.totalCopies - existing.availableCopies;
  const availableCopies = Math.max(0, data.totalCopies - borrowedCopies);

  await prisma.book.update({
    where: { id: bookId },
    data: { ...data, availableCopies },
  });

  revalidatePath("/admin/books");
  redirect("/admin/books");
}

export async function deleteBook(bookId: string) {
  await requireAdmin();

  const activeLoan = await prisma.loan.findFirst({
    where: { bookId, status: "ACTIVE" },
  });
  if (activeLoan) {
    throw new Error("Bu kitap ödünçte olduğu için silinemez.");
  }

  await prisma.loan.deleteMany({ where: { bookId } });
  await prisma.book.delete({ where: { id: bookId } });

  revalidatePath("/admin/books");
}
