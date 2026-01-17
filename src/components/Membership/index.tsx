import React from 'react'
import { MembershipCard } from './MembershipCard'

const defaultPlans = [
    {
        title: "Starter",
        price: "$19",
        features: ["1 book/month", "Online forums"],
        buttonText: "SUBSCRIBE NOW",
        variant: 'default' as const
    },
    {
        title: "Pro",
        price: "$29",
        features: ["2 books/month", "Virtual meetups"],
        buttonText: "SUBSCRIBE NOW",
        variant: 'pro' as const
    },
    {
        title: "Enterprise",
        price: "Custom",
        period: "", // No period for custom
        features: ["Team access", "Private sessions"],
        buttonText: "TALK TO US",
        variant: 'default' as const
    }
]

interface MembershipProps {
    title?: string
    plans?: typeof defaultPlans
}

export const Membership: React.FC<MembershipProps> = ({
    title = "Membership options",
    plans = defaultPlans
}) => {
    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-mono font-bold text-[#062730] tracking-tight">
                        {title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
                    {plans.map((plan, index) => (
                        <MembershipCard key={index} {...plan} />
                    ))}
                </div>
            </div>
        </section>
    )
}
