import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import BookForm from "../../BookForm";
import { updateBook } from "../../actions";

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await prisma.book.findUnique({ where: { id } });
  if (!book) notFound();

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Kitabı Düzenle</h1>
      <BookForm
        action={updateBook.bind(null, book.id)}
        defaultValues={book}
        submitLabel="Güncelle"
      />
    </div>
  );
}
