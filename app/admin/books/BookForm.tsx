import { buttonPrimary, input as inputClass, label as labelClass } from "@/lib/ui";

type BookFormValues = {
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
};

export default function BookForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  defaultValues?: BookFormValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="flex max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className={labelClass}>
          Başlık
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={defaultValues?.title}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="author" className={labelClass}>
          Yazar
        </label>
        <input
          id="author"
          name="author"
          required
          defaultValue={defaultValues?.author}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="isbn" className={labelClass}>
          ISBN
        </label>
        <input
          id="isbn"
          name="isbn"
          required
          defaultValue={defaultValues?.isbn}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="category" className={labelClass}>
          Kategori
        </label>
        <input
          id="category"
          name="category"
          required
          defaultValue={defaultValues?.category}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="totalCopies" className={labelClass}>
          Toplam Kopya
        </label>
        <input
          id="totalCopies"
          name="totalCopies"
          type="number"
          min={1}
          required
          defaultValue={defaultValues?.totalCopies ?? 1}
          className={inputClass}
        />
      </div>

      <button type="submit" className={buttonPrimary}>
        {submitLabel}
      </button>
    </form>
  );
}
