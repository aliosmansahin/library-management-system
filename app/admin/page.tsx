import { prisma } from "@/lib/prisma";
import { card } from "@/lib/ui";

export default async function AdminDashboard() {
  const [bookCount, activeLoans, members] = await Promise.all([
    prisma.book.count(),
    prisma.loan.findMany({ where: { status: "ACTIVE" } }),
    prisma.user.count({ where: { role: "MEMBER" } }),
  ]);

  const overdueCount = activeLoans.filter(
    (loan) => loan.dueDate.getTime() < new Date().setHours(0, 0, 0, 0),
  ).length;

  const stats = [
    { label: "Toplam Kitap", value: bookCount },
    { label: "Aktif Ödünç", value: activeLoans.length },
    { label: "Geciken Ödünç", value: overdueCount },
    { label: "Üye Sayısı", value: members },
  ];

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Panel</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`${card} p-4 hover:-translate-y-0.5`}
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold text-pink-700">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
