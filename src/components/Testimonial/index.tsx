import { cn } from '@/utilities/cn'
import { Star } from 'lucide-react'

type TestimonialProps = {
    quote: string
    author: string
    position: string
    numberOfStars?: number
    className?: string
}

export const Testimonial = ({
    quote,
    author,
    position,
    numberOfStars = 5,
    className
}: TestimonialProps) => {
    return (
        <div className={cn("flex flex-col items-center max-w-4xl mx-auto px-4 py-16 text-center", className)}>
            {/* Stars */}
            <div className="flex gap-1 mb-8">
                {[...Array(numberOfStars)].map((_, i) => (
                    <Star
                        key={i}
                        className="w-5 h-5 fill-[#FF9D7E] text-[#FF9D7E]"
                        strokeWidth={0}
                    />
                ))}
            </div>

            {/* Quote */}
            <blockquote className="mb-8">
                <p className="text-2xl md:text-3xl lg:text-4xl font-mono font-bold text-[#062730] leading-tight">
                    &quot;{quote}&quot;
                </p>
            </blockquote>

            {/* Author */}
            <div>
                <p className="text-muted-foreground font-medium">
                    {author}{position ? `, ${position}` : ''}
                </p>
            </div>
        </div>
    )
}
