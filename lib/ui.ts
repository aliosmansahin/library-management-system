// Ortak arayüz stil sabitleri — tüm sayfalarda tutarlı görünüm için tek kaynak.

export const card =
  "rounded-lg border border-pink-100 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md";

export const input =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors duration-150 focus:border-pink-500 focus:ring-2 focus:ring-pink-100";

export const select = `${input} cursor-pointer`;

export const label = "text-sm font-medium text-gray-700";

export const buttonPrimary =
  "inline-flex cursor-pointer items-center justify-center rounded-md bg-pink-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:bg-pink-700 hover:shadow active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100";

export const buttonSecondary =
  "inline-flex cursor-pointer items-center justify-center rounded-md border border-pink-200 bg-white px-3 py-1.5 text-sm font-medium text-pink-700 transition-colors duration-150 hover:bg-pink-50 active:scale-[0.98]";

export const linkAction =
  "cursor-pointer text-sm font-medium text-pink-600 transition-colors duration-150 hover:text-pink-800";

export const dangerAction =
  "cursor-pointer text-sm font-medium text-red-500 transition-colors duration-150 hover:text-red-700";

export const tableRow =
  "border-b border-gray-100 transition-colors duration-150 last:border-0 hover:bg-pink-50/60";

export function badgeTone(tone: "danger" | "warning" | "success") {
  const tones = {
    danger: "bg-red-50 text-red-700",
    warning: "bg-amber-50 text-amber-700",
    success: "bg-pink-50 text-pink-700",
  };
  return `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors duration-150 ${tones[tone]}`;
}
