import { stats as defaultStats } from "@/content/site";

export type StatItem = {
  number: string;
  label: string;
};

type StatsProps = {
  items?: StatItem[];
  className?: string;
};

export default function Stats({
  items = defaultStats,
  className = "",
}: StatsProps) {
  return (
    <dl
      className={`
        grid grid-cols-2
        gap-y-7
        border-t border-black/10
        py-8
        md:grid-cols-4
        md:gap-y-0
        md:py-10
        lg:pb-16 lg:pt-10
        ${className}
      `}
    >
      {items.map(({ number, label }, i) => (
        <div
          key={label}
          className={`
            flex min-w-0 flex-col
            justify-center
            px-4
            md:px-5
            lg:px-10

            ${i % 2 !== 0 ? "border-l border-black/15" : ""}

            ${i > 0 ? "md:border-l md:border-black/15" : ""}
          `}
        >
          {/* Statistics Number */}
          <dt
            className="
              text-[36px]
              font-bold
              leading-none
              tracking-[-1.5px]
              text-black
              md:text-[42px]
              lg:text-[56px]
            "
          >
            {number}
          </dt>

          {/* Statistics Label */}
          <dd
            className="
              mt-3
              text-[11px]
              font-medium
              leading-relaxed
              text-black
              md:text-[13px]
              lg:mt-4
              lg:text-[17px]
            "
          >
            {label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
