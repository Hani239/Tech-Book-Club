import { Testimonial } from '@/components/Testimonial'
import React from 'react'

type Props = {
    quote: string
    author: string
    position: string
    numberOfStars?: number
}

export const TestimonialBlock: React.FC<Props> = (props) => {
    return <Testimonial {...props} />
}
