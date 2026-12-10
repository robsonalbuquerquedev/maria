
import { Flower2 } from "lucide-react";
import Link from "next/link";

interface BrandLogoProps {
  showSymbol?: boolean;
}

export function BrandLogo({
  showSymbol = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="brand-logo"
      aria-label="Mariá - Página inicial"
    >
      {showSymbol && (
        <Flower2 size={25} strokeWidth={1.2} />
      )}

      <span>Mariá</span>
    </Link>
  );
}
