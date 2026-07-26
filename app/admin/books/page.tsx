import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { daysSince } from "@/lib/dates";
import { deleteBook } from "./actions";
import { buttonPrimary, card, dangerAction, linkAction, tableRow } from "@/lib/ui";

export default async function BooksPage() {
  const books = await prisma.book.findMany({ orderBy: { addedAt: "desc" } });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900">Kitaplar</h1>
        <Link href="/admin/books/new" className={buttonPrimary}>
          Kitap Ekle
        </Link>
      </div>

      <div className={`overflow-x-auto ${card}`}>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-pink-100 bg-pink-50/50 text-gray-500">
            <tr>
              <th className="px-4 py-2">Başlık</th>
              <th className="px-4 py-2">Yazar</th>
              <th className="px-4 py-2">Kategori</th>
              <th className="px-4 py-2">Müsait / Toplam</th>
              <th className="px-4 py-2">Kütüphanede</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className={tableRow}>
                <td className="px-4 py-2 font-medium text-gray-900">{book.title}</td>
                <td className="px-4 py-2 text-gray-600">{book.author}</td>
                <td className="px-4 py-2 text-gray-600">{book.category}</td>
                <td className="px-4 py-2 text-gray-600">
                  {book.availableCopies} / {book.totalCopies}
                </td>
                <td className="px-4 py-2 text-gray-600">
                  {daysSince(book.addedAt)} gün
                </td>
                <td className="px-4 py-2">
                  <div className="flex justify-end gap-4">
                    <Link href={`/admin/books/${book.id}/edit`} className={linkAction}>
                      Düzenle
                    </Link>
                    <form action={deleteBook.bind(null, book.id)}>
                      <button type="submit" className={dangerAction}>
                        Sil
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {books.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  Henüz kitap eklenmemiş.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
