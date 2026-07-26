import BookForm from "../BookForm";
import { createBook } from "../actions";

export default function NewBookPage() {
  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Kitap Ekle</h1>
      <BookForm action={createBook} submitLabel="Kaydet" />
    </div>
  );
}
