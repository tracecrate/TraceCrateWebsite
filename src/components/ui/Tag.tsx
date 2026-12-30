export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-black/30 bg-white px-4 py-1 font-mono text-xs font-bold text-black">
      ◆ {children}
    </span>
  );
}
