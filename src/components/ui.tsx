import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Official Nara wordmark (public/brand). `inverted` is the all-white version for dark backgrounds. */
export function NaraLogo({ inverted = false, className = "h-8" }: { inverted?: boolean; className?: string }) {
  if (inverted) {
    return <Image src="/brand/nara-wordmark-white.png" alt="Nara" width={748} height={251} priority className={`w-auto ${className}`} />;
  }
  // The navy wordmark disappears on the dark theme, so the white one takes over there.
  return (
    <>
      <Image src="/brand/nara-wordmark.png" alt="Nara" width={748} height={251} priority className={`w-auto dark:hidden ${className}`} />
      <Image src="/brand/nara-wordmark-white.png" alt="" width={748} height={251} priority className={`hidden w-auto dark:block ${className}`} />
    </>
  );
}

/** Nara app icon (navy rounded square with the cyan N). */
export function NaraIcon({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/nara-icon.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    />
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "dark" | "light" | "brand";
  size?: "md" | "lg";
};

export function ButtonLink({
  variant = "dark",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    dark: "bg-primary-500 text-white hover:bg-primary-600",
    light: "bg-card text-navy hover:bg-surface-2 ring-1 ring-line",
    brand: "bg-primary-500 text-white hover:bg-primary-600",
  };
  const sizes = {
    md: "h-[49px] px-[18px] text-base",
    lg: "h-[52px] px-6 text-base",
  };
  return (
    <Link
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}

/** Small mono pill label used above section headings. */
export function Eyebrow({ children, className = "border-line bg-surface text-body" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md border px-3 py-1.5 font-mono text-[13px] ${className}`}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${centered ? "mx-auto max-w-[620px] items-center text-center" : "max-w-[620px]"}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance text-navy sm:text-[46px]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-[480px] text-base leading-relaxed text-body">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1340px] px-5 sm:px-[30px] ${className}`}>
      {children}
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M5 5l10 10M15 5L5 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
