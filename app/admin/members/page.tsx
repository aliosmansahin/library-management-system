import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/dates";
import { createMember, deleteMember } from "./actions";
import {
  buttonPrimary,
  card,
  dangerAction,
  input as inputClass,
  label as labelClass,
  tableRow,
} from "@/lib/ui";

export default async function MembersPage() {
  const members = await prisma.user.findMany({
    where: { role: "MEMBER" },
    orderBy: { createdAt: "desc" },
    include: {
      loans: { where: { status: "ACTIVE" } },
    },
  });

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Üyeler</h1>

      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className={`overflow-x-auto ${card}`}>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-pink-100 bg-pink-50/50 text-gray-500">
              <tr>
                <th className="px-4 py-2">Ad</th>
                <th className="px-4 py-2">E-posta</th>
                <th className="px-4 py-2">Kayıt Tarihi</th>
                <th className="px-4 py-2">Aktif Ödünç</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className={tableRow}>
                  <td className="px-4 py-2 font-medium text-gray-900">{member.name}</td>
                  <td className="px-4 py-2 text-gray-600">{member.email}</td>
                  <td className="px-4 py-2 text-gray-600">
                    {formatDate(member.createdAt)}
                  </td>
                  <td className="px-4 py-2 text-gray-600">{member.loans.length}</td>
                  <td className="px-4 py-2 text-right">
                    <form action={deleteMember.bind(null, member.id)}>
                      <button type="submit" className={dangerAction}>
                        Sil
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {members.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                    Henüz üye eklenmemiş.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={`${card} p-4`}>
          <h2 className="mb-3 text-sm font-semibold text-gray-900">Yeni Üye Ekle</h2>
          <form action={createMember} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className={labelClass}>
                Ad Soyad
              </label>
              <input id="name" name="name" required className={inputClass} />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className={labelClass}>
                E-posta
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="password" className={labelClass}>
                Şifre
              </label>
              <input
                id="password"
                name="password"
                type="password"
                minLength={6}
                required
                className={inputClass}
              />
            </div>
            <button type="submit" className={buttonPrimary}>
              Üye Ekle
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
