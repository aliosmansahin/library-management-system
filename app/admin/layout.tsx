import { requireAdmin } from "@/lib/session";
import Nav from "@/components/Nav";

const links = [
  { href: "/admin", label: "Panel" },
  { href: "/admin/books", label: "Kitaplar" },
  { href: "/admin/members", label: "Üyeler" },
  { href: "/admin/loans", label: "Ödünç İşlemleri" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex flex-1 flex-col">
      <Nav title="Kütüphane Yönetimi" links={links} userName={user.name ?? ""} />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6">
        {children}
      </main>
    </div>
  );
}
