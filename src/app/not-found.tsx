import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body className="flex min-h-screen items-center justify-center bg-white p-6 text-center text-[#0e0e10]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5f2c]">
            404
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#0b1f3a]">
            Page not found
          </h1>
          <Link
            href="/en"
            className="mt-6 inline-block rounded-[8px] bg-[#b8975a] px-6 py-3 text-sm font-semibold text-[#0b1f3a]"
          >
            Back to Home
          </Link>
        </div>
      </body>
    </html>
  );
}
