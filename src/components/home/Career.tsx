'use client'

import Image from 'next/image'
import { Briefcase } from '@phosphor-icons/react'
import { CareerItemType, careerList } from '@/config/infoConfig'

function CareerItem({ careerItem }: { careerItem: CareerItemType }) {
  const name = careerItem.website ? (
    <a
      href={careerItem.website}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-primary"
    >
      {careerItem.company}
    </a>
  ) : (
    careerItem.company
  )

  return (
    <li className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-muted/50 dark:hover:bg-white/10">
      <div className="relative flex h-11 w-11 flex-none items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-white shadow-sm">
        {careerItem.image ? (
          <Image
            src={careerItem.image}
            alt={`${careerItem.company} logo`}
            fill
            sizes="44px"
            className="object-contain p-1"
          />
        ) : (
          <span className="text-sm font-semibold text-primary">
            {careerItem.company.charAt(0)}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <span className="text-sm font-medium leading-snug text-foreground">
          {name}
        </span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {careerItem.start} – {careerItem.end}
        </span>
      </div>
    </li>
  )
}

export default function Career() {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/40 p-5 shadow-sm sm:p-6">
      <h2 className="flex items-center text-sm font-semibold text-foreground">
        <Briefcase size={22} weight="duotone" />
        <span className="ml-3">我曾经去过的公司</span>
      </h2>
      <ol className="mt-4 space-y-0.5">
        {careerList.map((careerItem) => (
          <CareerItem key={careerItem.company} careerItem={careerItem} />
        ))}
      </ol>
    </div>
  )
}
