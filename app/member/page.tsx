import { prisma } from "@/lib/prisma";
import { requireMember } from "@/lib/session";
import { formatDate, remainingDays } from "@/lib/dates";
import { badgeTone, card } from "@/lib/ui";

export default async function MemberPage() {
  const user = await requireMember();

  const loans = await prisma.loan.findMany({
    where: { userId: user.id, status: "ACTIVE" },
    include: { book: true },
    orderBy: { dueDate: "asc" },
  });

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">
        Ödünç Aldığım Kitaplar
      </h1>

      {loans.length === 0 ? (
        <p className="text-sm text-gray-500">Şu anda ödünç aldığınız bir kitap yok.</p>
      ) : (
        <div className="grid gap-4">
          {loans.map((loan) => {
            const days = remainingDays(loan.dueDate);
            const overdue = days < 0;
            const tone = overdue ? "danger" : days <= 3 ? "warning" : "success";
            return (
              <div key={loan.id} className={`${card} p-4 hover:-translate-y-0.5`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{loan.book.title}</p>
                    <p className="text-sm text-gray-500">{loan.book.author}</p>
                  </div>
                  <span className={badgeTone(tone)}>
                    {overdue ? `${Math.abs(days)} gün geçti` : `${days} gün kaldı`}
                  </span>
                </div>
                <div className="mt-3 flex gap-6 text-sm text-gray-500">
                  <span>Alış: {formatDate(loan.borrowedAt)}</span>
                  <span>İade Tarihi: {formatDate(loan.dueDate)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
