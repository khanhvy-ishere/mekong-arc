import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl font-bold text-divider">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-midnight">
        Trang không tồn tại / Page not found
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Memo hoặc trang bạn tìm có thể đã được đổi tên.
      </p>
      <Link
        href="/"
        className="mt-6 rounded bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-glow"
      >
        Về trang chủ / Back home
      </Link>
    </div>
  );
}