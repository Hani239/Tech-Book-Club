import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/cn'
import { SquareCheck } from 'lucide-react'
import React from 'react'

interface MembershipCardProps {
    title: string
    price: string
    period?: string
    features: string[]
    buttonText: string
    variant?: 'default' | 'pro'
}

export const MembershipCard: React.FC<MembershipCardProps> = ({
    title,
    price,
    period = "/month",
    features,
    buttonText,
    variant = 'default'
}) => {
    const isPro = variant === 'pro'

    return (
        <div className={cn(
            "flex flex-col p-8 rounded-xl border transition-all duration-300 aspect-[3/4]",
            isPro
                ? "bg-linear-to-b from-[#fffaf6] to-[#e6f4f6] border-[#e6f4f6] shadow-lg scale-105 z-10"
                : "bg-white border-border hover:border-primary/20 hover:shadow-md"
        )}>
            <div className="mb-6">
                <h3 className="text-2xl font-bold font-mono text-[#062730] mb-2">{title}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold font-mono text-[#062730]">{price}</span>
                    {period && <span className="text-sm text-muted-foreground font-medium">{period}</span>}
                </div>
            </div>

            <ul className="space-y-5 mb-8 flex-1">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div className="p-0.5 shrink-0 mt-1">
                            <SquareCheck className="w-4 h-4 text-[#062730]" strokeWidth={3} />
                        </div>
                        <span className="text-base text-[#062730]/80 font-medium">{feature}</span>
                    </li>
                ))}
            </ul>

            <Button
                variant="outline"
                className={cn(
                    "w-full uppercase font-mono tracking-wider border-2 border-[#062730] text-[#062730] hover:bg-[#fff4ee] rounded-md h-12 text-sm font-bold",
                    isPro ? "bg-[#fff4ee]" : "bg-transparent"
                )}
            >
                {buttonText}
            </Button>
        </div>
    )
}
