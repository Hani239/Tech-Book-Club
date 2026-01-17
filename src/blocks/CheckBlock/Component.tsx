import { CheckRight } from '@/components/CheckRight'
import { Media } from '@/components/Media'
import React from 'react'

type CheckBlockProps = {
    title: string
    features: { text: string; id?: string }[]
    image: any
}

export const CheckBlock: React.FC<CheckBlockProps> = (props) => {
    const { title, features, image } = props

    // Transform features array of objects to array of strings for CheckRight
    const featureList = features?.map((f) => f.text) || []

    return (
        <section className="container py-8 md:py-12 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Image on Left */}
                <div className="w-full">
                    {image && typeof image === 'object' && (
                        <Media resource={image} className="w-full h-auto rounded-xl shadow-2xl" imgClassName="rounded-xl" />
                    )}
                </div>

                {/* CheckRight on Right */}
                <div className="w-full">
                    <CheckRight title={title} features={featureList} />
                </div>
            </div>
        </section>
    )
}
