import Image from "next/image";
import Link from "next/link";
import brand from "@/lib/brand.json";
export default function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/" className="brand original-brand">
      <Image
        src={brand.src}
        alt={brand.alt}
        width={brand.width}
        height={brand.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "auto" : "low"}
        unoptimized
      />
    </Link>
  );
}
