import { SmallCard } from '@/components/SmallCard'
import { Button } from '@/components/ui/button'
import { ArrowDown } from 'lucide-react'

interface HeroLeftProps {
    title?: string
    description?: string
}

export const HeroLeft: React.FC<HeroLeftProps> = ({ title, description }) => {
    return (
        <div className="flex flex-col justify-center gap-8 max-w-2xl">
            <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-linear-to-br from-[#c58663] to-[#062730]">
                    {title || "Join the ultimate tech book club"}
                </h1>
                <p className="text-base md:text-lg text-[#062730]/80 leading-relaxed max-w-lg">
                    {description || "Turn your reading time into learning time with fellow tech enthusiasts. Get curated recommendations, join vibrant discussions, and level up your skills one chapter at a time."}
                </p>
            </div>

            <div className="flex gap-4">
                <Button
                    className="bg-[#FAF5F2] border-2 border-[#062730] text-[#062730] hover:bg-[#062730] hover:text-white transition-colors uppercase font-mono tracking-widest text-xs md:text-sm h-12 px-8 rounded-lg font-bold shadow-none"
                >
                    REVIEW MEMBERSHIP OPTIONS <ArrowDown className="ml-2 w-4 h-4" />
                </Button>
            </div>

            <div className="pt-4">
                <SmallCard />
            </div>
        </div>
    )
}
