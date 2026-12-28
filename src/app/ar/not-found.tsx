import Link from "next/link";

export default function NotFound() {
  return (
    <main className="missing-page">
      <h1>الصفحة غير موجودة</h1>
      <Link href="/ar">العودة إلى الرئيسية</Link>
    </main>
  );
}
