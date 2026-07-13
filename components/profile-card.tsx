import Image from 'next/image'
import { ArrowUpRight, MapPin } from 'lucide-react'

type ProfileCardProps = {
  location: string
}

export function ProfileCard({ location }: ProfileCardProps) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-primary/40 bg-card/30 p-8 shadow-[0_0_60px_-10px_oklch(0.68_0.27_350/0.6)] backdrop-blur-sm">
      <div className="flex flex-col items-center text-center">
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-primary shadow-[0_0_30px_-2px_oklch(0.68_0.27_350/0.8)]">
          <Image
            src="/images/profile.png"
            alt="Profile picture"
            fill
            className="object-cover"
            priority
          />
        </div>

        <h1 className="mt-5 text-balance font-serif text-3xl font-bold text-card-foreground">
          Amelia
        </h1>
        <p className="mt-2 max-w-xs text-pretty leading-relaxed text-muted-foreground">
          hii i&apos;m Amelia I&apos;m looking for a 🌶️ content partner in {location}
        </p>

        {/* Status tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/60 px-3 py-1.5 text-xs font-semibold text-card-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Active Now
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-secondary/60 px-3 py-1.5 text-xs font-semibold text-card-foreground">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            {location}
          </span>
        </div>
      </div>

      {/* Single link */}
      <a
        href="https://www.fanvue.com/ameliaportman"
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 flex items-center justify-center gap-2 rounded-xl border border-primary/60 bg-primary px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-[0_0_25px_-3px_oklch(0.68_0.27_350/0.9)] transition-all hover:shadow-[0_0_35px_0px_oklch(0.68_0.27_350/1)] hover:brightness-110"
      >
        I Only Reply Here
        <ArrowUpRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  )
}
