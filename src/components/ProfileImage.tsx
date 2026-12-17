import Image from "next/image";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

type ProfileImageProps = {
  className?: string;
  sizes?: string;
  preload?: boolean;
  decorative?: boolean;
};

export function ProfileImage({
  className,
  sizes = "320px",
  preload = false,
  decorative = false,
}: ProfileImageProps) {
  return (
    <Image
      src={siteConfig.profileImage.src}
      alt={decorative ? "" : siteConfig.profileImage.alt}
      width={siteConfig.profileImage.width}
      height={siteConfig.profileImage.height}
      sizes={sizes}
      preload={preload}
      className={cn("object-cover", className)}
    />
  );
}
