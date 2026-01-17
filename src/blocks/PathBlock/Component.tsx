import { PathComp } from '@/components/PathComp'
import React from 'react'

type PathBlockProps = {
    title: string
    steps: { text: string; id?: string }[]
}

export const PathBlock: React.FC<PathBlockProps> = (props) => {
    const { title, steps } = props

    // Transform payload steps to PathComp steps format
    const mappedSteps = steps?.map((step, index) => ({
        number: index + 1,
        text: step.text,
    })) || []

    return (
        <PathComp title={title} steps={mappedSteps} />
    )
}
