import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const memberPassword = await bcrypt.hash("member123", 10);

  await prisma.user.upsert({
    where: { email: "admin@library.local" },
    update: {},
    create: {
      name: "Kütüphane Yöneticisi",
      email: "admin@library.local",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });

  const member = await prisma.user.upsert({
    where: { email: "uye@library.local" },
    update: {},
    create: {
      name: "Ahmet Yılmaz",
      email: "uye@library.local",
      passwordHash: memberPassword,
      role: "MEMBER",
    },
  });

  const book1 = await prisma.book.upsert({
    where: { isbn: "9789750718533" },
    update: {},
    create: {
      title: "Suç ve Ceza",
      author: "Fyodor Dostoyevski",
      isbn: "9789750718533",
      category: "Roman",
      totalCopies: 3,
      availableCopies: 2,
    },
  });

  const book2 = await prisma.book.upsert({
    where: { isbn: "9789750738128" },
    update: {},
    create: {
      title: "Simyacı",
      author: "Paulo Coelho",
      isbn: "9789750738128",
      category: "Roman",
      totalCopies: 2,
      availableCopies: 2,
    },
  });

  await prisma.book.upsert({
    where: { isbn: "9786053606030" },
    update: {},
    create: {
      title: "Tutunamayanlar",
      author: "Oğuz Atay",
      isbn: "9786053606030",
      category: "Roman",
      totalCopies: 1,
      availableCopies: 1,
    },
  });

  const existingLoan = await prisma.loan.findFirst({
    where: { userId: member.id, bookId: book1.id, status: "ACTIVE" },
  });

  if (!existingLoan) {
    const borrowedAt = new Date();
    const dueDate = new Date(borrowedAt);
    dueDate.setDate(dueDate.getDate() + 14);

    await prisma.loan.create({
      data: {
        bookId: book1.id,
        userId: member.id,
        borrowedAt,
        dueDate,
        status: "ACTIVE",
      },
    });
  }

  const overdueLoanExists = await prisma.loan.findFirst({
    where: { userId: member.id, bookId: book2.id, status: "ACTIVE" },
  });

  if (!overdueLoanExists) {
    const borrowedAt = new Date();
    borrowedAt.setDate(borrowedAt.getDate() - 20);
    const dueDate = new Date(borrowedAt);
    dueDate.setDate(dueDate.getDate() + 14);

    await prisma.loan.create({
      data: {
        bookId: book2.id,
        userId: member.id,
        borrowedAt,
        dueDate,
        status: "ACTIVE",
      },
    });

    await prisma.book.update({
      where: { id: book2.id },
      data: { availableCopies: { decrement: 1 } },
    });
  }

  console.log("Seed tamamlandı.");
  console.log("Admin girişi: admin@library.local / admin123");
  console.log("Üye girişi: uye@library.local / member123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
