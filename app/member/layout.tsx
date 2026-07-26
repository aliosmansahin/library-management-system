import { requireMember } from "@/lib/session";
import Nav from "@/components/Nav";

const links = [{ href: "/member", label: "Kitaplarım" }];

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireMember();

  return (
    <div className="flex flex-1 flex-col">
      <Nav title="Kütüphanem" links={links} userName={user.name ?? ""} />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6">
        {children}
      </main>
    </div>
  );
}
