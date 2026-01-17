import { HeroLeft } from '@/components/HeroLeft'
import { Media } from '@/components/Media'
import React from 'react'

type HeroBlockProps = {
    title: string
    description: string
    image: any // Using any for media to avoid complexity with ungenerated types
}

export const HeroBlock: React.FC<HeroBlockProps> = (props) => {
    const { title, description, image } = props

    return (
        <section className="bg-[#faf5f2] pt-32 pb-8 md:pt-40 md:pb-12 lg:pt-48 lg:pb-24 relative overflow-hidden">
            {/* Background Grid Pattern Overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(#062730 1px, transparent 1px), linear-gradient(90deg, #062730 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                }}
            />
            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <HeroLeft title={title} description={description} />
                    <div className="w-full order-first lg:order-last rounded-2xl">
                        {image && typeof image === 'object' && (
                            <Media resource={image} className="w-full h-auto rounded-xl shadow-2xl" imgClassName="rounded-xl" />
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
