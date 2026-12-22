import Image from "next/image"

import { cn } from "@/lib/utils"

// A screenshot of the app in both of its themes. The site follows the system
// appearance, so it shows the one that matches the page around it: the light
// window on paper, the charcoal one on charcoal. `name` is the file stem under
// /shots, with -light and -dark beside each other.
export default function ThemedShot({
  name,
  alt,
  width,
  height,
  sizes,
  priority,
  className,
}: {
  name: string
  alt: string
  width: number
  height: number
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <>
      <Image
        src={`/shots/${name}-light.png`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn("dark:hidden", className)}
      />
      <Image
        src={`/shots/${name}-dark.png`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn("hidden dark:block", className)}
      />
    </>
  )
}
