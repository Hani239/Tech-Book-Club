import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'
import React from 'react'

interface ClubLeftProps {
    title?: string
    description?: string
    media?: MediaType | string
}

export const ClubLeft: React.FC<ClubLeftProps> = ({ title, description, media }) => {
    return (
        <div className="flex flex-col gap-6 relative max-w-2xl">
            <div className="space-y-6 relative">
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-mono font-bold tracking-tight text-[#062730] relative inline-block">
                    {title || "Tech Book Club"}
                </h2>
                <p className="text-lg text-[#062730]/80 leading-relaxed max-w-lg">
                    {description || "Join our community of readers and learners as we explore the latest in technology."}
                </p>
            </div>
        </div>
    )
}
