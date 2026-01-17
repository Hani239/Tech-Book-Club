import { SquareCheck } from "lucide-react"

interface CheckRightProps {
    title?: string
    features?: string[]
}

const defaultFeatures = [
    "Monthly/Yearly Curated Books",
    "Dedicated Reader Forums",
    "Early Access to New Releases",
    "Exclusive Author Webinars"
]

export const CheckRight: React.FC<CheckRightProps> = ({
    title = "Read Together, Grow Together",
    features = defaultFeatures
}) => {
    return (
        <div className="flex flex-col gap-6 p-6">
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold tracking-tight text-[#062730] mb-4">
                {title}
            </h3>
            <ul className="space-y-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-4">
                        <SquareCheck className="w-6 h-6 text-[#062730] shrink-0" strokeWidth={1.5} />
                        <span className="text-lg text-[#062730]/80 leading-relaxed">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
