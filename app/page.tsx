import Image from 'next/image'
import { headers } from 'next/headers'
import { ProfileCard } from '@/components/profile-card'

export default async function Page() {
  const headerList = await headers()
  const rawCity = headerList.get('x-vercel-ip-city')
  const location = rawCity ? decodeURIComponent(rawCity) : 'Seattle'

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      {/* Background image */}
      <Image
        src="/images/background.png"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
      />
      {/* Overlay for contrast */}
      <div
        className="absolute inset-0 bg-background/70 mix-blend-multiply"
        aria-hidden="true"
      />

      {/* Center content */}
      <div className="relative z-10 flex w-full justify-center">
        <ProfileCard location={location} />
      </div>
    </main>
  )
}
