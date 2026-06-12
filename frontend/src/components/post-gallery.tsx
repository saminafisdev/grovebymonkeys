import { cn } from "@/lib/utils"

interface PostGalleryProps {
  images: string[]
}

export function PostGallery({ images }: PostGalleryProps) {
  const len = images.length

  if (!len) return null

  const Image = ({ src, className }: { src: string; className?: string }) => (
    <img
      src={src}
      alt=""
      className={cn("block h-full w-full object-cover", className)}
    />
  )

  if (len === 1) {
    return (
      <div className="overflow-hidden rounded-xl">
        <Image src={images[0]} />
      </div>
    )
  }

  if (len === 2) {
    return (
      <div className="grid h-[400px] grid-cols-2 gap-1 overflow-hidden rounded-xl">
        <div className="overflow-hidden">
          <Image src={images[0]} />
        </div>

        <div className="overflow-hidden">
          <Image src={images[1]} />
        </div>
      </div>
    )
  }

  if (len === 3) {
    return (
      <div
        className="grid h-[400px] gap-1 overflow-hidden rounded-xl"
        style={{
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gridTemplateAreas: `
            "left top"
            "left bottom"
          `,
        }}
      >
        <div className="overflow-hidden" style={{ gridArea: "left" }}>
          <Image src={images[0]} />
        </div>

        <div className="overflow-hidden" style={{ gridArea: "top" }}>
          <Image src={images[1]} />
        </div>

        <div className="overflow-hidden" style={{ gridArea: "bottom" }}>
          <Image src={images[2]} />
        </div>
      </div>
    )
  }

  if (len === 4) {
    return (
      <div className="grid h-[400px] grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-xl">
        {images.slice(0, 4).map((src, i) => (
          <div key={i} className="overflow-hidden">
            <Image src={src} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid h-[400px] grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-xl">
      <div className="overflow-hidden">
        <Image src={images[0]} />
      </div>

      <div className="overflow-hidden">
        <Image src={images[1]} />
      </div>

      <div className="overflow-hidden">
        <Image src={images[2]} />
      </div>

      <div className="relative overflow-hidden">
        <Image src={images[3]} />

        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-3xl font-semibold text-white">
          +{len - 4}
        </div>
      </div>
    </div>
  )
}
