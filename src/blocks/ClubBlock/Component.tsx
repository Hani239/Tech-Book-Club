import React from 'react'

import { ClubLeft } from '@/components/ClubLeft'
import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'

export type ClubBlockProps = {
    title?: string
    description?: string
    image?: MediaType
}

export const ClubBlock: React.FC<ClubBlockProps> = ({ title, description, image }) => {
    return (
        <div className="container my-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <ClubLeft title={title} description={description} />
                {image && (
                    <div className="relative">
                        <Media resource={image} className="w-full" imgClassName="w-full h-auto object-cover rounded-lg" />
                    </div>
                )}
            </div>
        </div>
    )
}
