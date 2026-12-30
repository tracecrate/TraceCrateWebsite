const items = [
  "left-[6%] top-[15%] h-4 w-4 rounded-full border-2",
  "right-[18%] top-[22%] h-4 w-4 rounded border-2",
  "left-[14%] bottom-[18%] h-7 w-0.5 -rotate-45 bg-current",
  "right-[10%] bottom-[30%] h-4 w-4 rotate-45 border-2",
];
export default function Shapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {items.map((c, i) => (
        <span
          key={c}
          style={{ animationDelay: `${i * 0.7}s` }}
          className={`absolute animate-float border-current ${c}`}
        />
      ))}
    </div>
  );
}
