import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "@/config/assets";

export function Logo({
  href = "/",
  withText = true,
  size = 32,
}: {
  href?: string;
  withText?: boolean;
  size?: number;
}) {
  return (
    <Link
      href={href}
      aria-label="Spendly home"
      className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
    >
      <Image
        src={brandAssets.logo}
        alt=""
        width={size}
        height={size}
        className="rounded-xl"
        priority
      />
      {withText ? <span className="text-lg">Spendly</span> : null}
    </Link>
  );
}
