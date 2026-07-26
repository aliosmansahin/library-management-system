import LoginForm from "./LoginForm";
import { card } from "@/lib/ui";

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <div className={`w-full max-w-sm ${card} p-6`}>
        <h1 className="mb-1 text-lg font-semibold text-pink-700">
          Kütüphane Yönetim Sistemi
        </h1>
        <p className="mb-6 text-sm text-gray-500">Hesabınızla giriş yapın.</p>
        <LoginForm />
        <div className="mt-6 border-t border-pink-100 pt-4 text-xs text-gray-400">
          <p>Demo admin: admin@library.local / admin123</p>
          <p>Demo üye: uye@library.local / member123</p>
        </div>
      </div>
    </div>
  );
}
