import { prisma } from "@/lib/prisma";
import { formatDate, remainingDays } from "@/lib/dates";
import { createLoan, returnLoan } from "./actions";
import {
  badgeTone,
  buttonPrimary,
  card,
  input as inputClass,
  label as labelClass,
  linkAction,
  select as selectClass,
  tableRow,
} from "@/lib/ui";

export default async function LoansPage() {
  const [activeLoans, availableBooks, members] = await Promise.all([
    prisma.loan.findMany({
      where: { status: "ACTIVE" },
      include: { book: true, user: true },
      orderBy: { dueDate: "asc" },
    }),
    prisma.book.findMany({ where: { availableCopies: { gt: 0 } }, orderBy: { title: "asc" } }),
    prisma.user.findMany({ where: { role: "MEMBER" }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Ödünç İşlemleri</h1>

      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className={`overflow-x-auto ${card}`}>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-pink-100 bg-pink-50/50 text-gray-500">
              <tr>
                <th className="px-4 py-2">Kitap</th>
                <th className="px-4 py-2">Üye</th>
                <th className="px-4 py-2">Alış Tarihi</th>
                <th className="px-4 py-2">İade Tarihi</th>
                <th className="px-4 py-2">Kalan Gün</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {activeLoans.map((loan) => {
                const days = remainingDays(loan.dueDate);
                const overdue = days < 0;
                const tone = overdue ? "danger" : days <= 3 ? "warning" : "success";
                return (
                  <tr key={loan.id} className={tableRow}>
                    <td className="px-4 py-2 font-medium text-gray-900">{loan.book.title}</td>
                    <td className="px-4 py-2 text-gray-600">{loan.user.name}</td>
                    <td className="px-4 py-2 text-gray-600">{formatDate(loan.borrowedAt)}</td>
                    <td className="px-4 py-2 text-gray-600">{formatDate(loan.dueDate)}</td>
                    <td className="px-4 py-2">
                      <span className={badgeTone(tone)}>
                        {overdue ? `${Math.abs(days)} gün geçti` : `${days} gün kaldı`}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right">
                      <form action={returnLoan.bind(null, loan.id)}>
                        <button type="submit" className={linkAction}>
                          İade Al
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
              {activeLoans.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                    Aktif ödünç kaydı yok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={`${card} p-4`}>
          <h2 className="mb-3 text-sm font-semibold text-gray-900">Kitap Ödünç Ver</h2>
          <form action={createLoan} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="bookId" className={labelClass}>
                Kitap
              </label>
              <select id="bookId" name="bookId" required className={selectClass}>
                <option value="">Seçin...</option>
                {availableBooks.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.title} ({book.availableCopies} müsait)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="userId" className={labelClass}>
                Üye
              </label>
              <select id="userId" name="userId" required className={selectClass}>
                <option value="">Seçin...</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="durationDays" className={labelClass}>
                Ödünç Süresi (gün)
              </label>
              <input
                id="durationDays"
                name="durationDays"
                type="number"
                min={1}
                defaultValue={14}
                required
                className={inputClass}
              />
            </div>

            <button type="submit" className={buttonPrimary}>
              Ödünç Ver
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
