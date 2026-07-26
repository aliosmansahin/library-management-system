"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/actions";
import { buttonSecondary } from "@/lib/ui";

export default function Nav({
  title,
  links,
  userName,
}: {
  title: string;
  links: { href: string; label: string }[];
  userName: string;
}) {
  const pathname = usePathname();

  return (
    <header className="border-b border-pink-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <span className="text-sm font-semibold text-pink-700">{title}</span>
          <nav className="flex gap-1">
            {links.map((link) => {
              const active =
                link.href === "/admin" || link.href === "/member"
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    active
                      ? "cursor-pointer rounded-md bg-pink-50 px-3 py-1.5 text-sm font-medium text-pink-700 transition-colors duration-150"
                      : "cursor-pointer rounded-md px-3 py-1.5 text-sm text-gray-600 transition-colors duration-150 hover:bg-pink-50 hover:text-pink-700"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{userName}</span>
          <form action={signOutAction}>
            <button type="submit" className={buttonSecondary}>
              Çıkış Yap
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
