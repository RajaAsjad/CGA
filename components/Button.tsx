import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "on-orange";
  className?: string;
  "data-cta"?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  "data-cta": dataCta,
}: Props) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`} data-cta={dataCta}>
      {children}
      <svg className="arrow" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path
          d="M2 7h10M8 3l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
