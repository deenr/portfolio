import Image from "next/image";
import type { ThemedImage } from "../lib/projects";

interface ScreenshotProps {
  src: string | ThemedImage;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** A 16:10 screenshot. Pass a light and a dark image to follow the site's theme. */
export function Screenshot({ src, alt, className = "", priority }: ScreenshotProps) {
  const image = (source: string, visibility = "") => (
    <Image
      src={source}
      alt={alt}
      width={1280}
      height={800}
      // A hidden theme variant is never fetched while it loads lazily.
      loading={priority && !visibility ? "eager" : "lazy"}
      className={`aspect-[16/10] w-full object-cover border border-foreground/15 ${visibility} ${className}`}
    />
  );

  if (typeof src === "string") return image(src);

  return (
    <>
      {image(src.light, "dark:hidden")}
      {image(src.dark, "hidden dark:block")}
    </>
  );
}
