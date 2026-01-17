import React from 'react'

interface PathCompProps {
    title?: React.ReactNode
    steps?: {
        number: number | string
        text: string
    }[]
}

const defaultSteps = [
    {
        number: 1,
        text: "Choose your membership tier"
    },
    {
        number: 2,
        text: "Get your monthly book selection"
    },
    {
        number: 3,
        text: "Join our discussion forums"
    },
    {
        number: 4,
        text: "Attend exclusive meetups"
    }
]

const Arrow = () => (
    <svg
        viewBox="0 0 100 50"
        className="w-16 h-8 md:w-24 md:h-12 text-[#ff9f7f] shrink-0 transform -rotate-12 hidden md:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
    >
        <path d="M10 40 Q 50 10 90 20" strokeLinecap="round" />
        <path d="M75 12 L 90 20 L 80 30" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const PathComp: React.FC<PathCompProps> = ({
    title = <h2 className="text-4xl md:text-5xl font-mono font-bold text-[#062730] tracking-tight">Your tech<br />reading journey</h2>,
    steps = defaultSteps
}) => {
    return (
        <div className="w-full py-20 px-4 bg-[#fdfaf8] overflow-hidden relative container rounded-xl">
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <div className="text-center mb-16">
                    {typeof title === 'string' ? (
                        <h2 className="text-4xl md:text-5xl font-mono font-bold text-[#062730] tracking-tight">{title}</h2>
                    ) : (
                        title
                    )}
                </div>

                {/* Steps Container */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-6 md:gap-4 lg:gap-8 p-10">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.number}>
                            <div className="flex flex-col items-start gap-4  relative group">
                                {/* Number Box */}
                                <div className="w-12 h-12 border-2 border-[#062730] rounded-lg flex items-center justify-center text-2xl font-mono font-bold text-[#062730] bg-white transition-transform group-hover:-translate-y-1 duration-300 shadow-xs">
                                    {step.number}
                                </div>

                                {/* Text */}
                                <p className="text-lg font-mono font-medium text-[#062730] leading-tight">
                                    {step.text}
                                </p>
                            </div>

                            {/* Arrow between steps */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:flex items-center justify-center -mt-12 opacity-80">
                                    <Arrow />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Background Grid Pattern Overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(#062730 1px, transparent 1px), linear-gradient(90deg, #062730 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                }}
            />
        </div>
    )
}
