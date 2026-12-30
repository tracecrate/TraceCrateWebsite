import Link from "next/link";
export default function Button({
  href = "#contact",
  variant = "dark",
  children,
}: {
  href?: string;
  variant?: "dark" | "light";
  children: React.ReactNode;
}) {
  const tone =
    variant === "dark"
      ? "bg-black text-white shadow-[inset_0_0_10px_#fff8]"
      : "border border-black/30 bg-white text-black shadow-md";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${tone}`}
    >
      {children}
    </Link>
  );
}
