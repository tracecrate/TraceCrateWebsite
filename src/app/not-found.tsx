import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center gap-5 px-6 pt-28 pb-16 text-center">
      <h1 className="text-4xl font-bold md:text-6xl">Page not found</h1>
      <p className="text-neutral-600">This page may have moved or is no longer available.</p>
      <Link href="/" className="rounded-full bg-black px-6 py-3 font-semibold text-white">Back to home</Link>
    </section>
  );
}
