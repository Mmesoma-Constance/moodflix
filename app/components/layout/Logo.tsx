import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/app/constants/site";

type LogoProps = {
  showText?: boolean;
  size?: number;
  className?: string;
};

export default function Logo({
  showText = true,
  size = 40,
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`Go to ${SITE.name} homepage`}
      className={`flex items-center gap-3 ${className}`}
    >
      <div
        className="relative overflow-hidden rounded-lg"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logos/moodflix-logo.png"
          alt={`${SITE.name} logo`}
          fill
          sizes=""
          priority
          className="object-contain"
        />
      </div>

      {showText && (
        <span className="text-2xl font-semibold tracking-tight text-white">
          {SITE.name}
        </span>
      )}
    </Link>
  );
}