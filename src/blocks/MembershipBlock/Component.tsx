import { Membership } from '@/components/Membership'
import React from 'react'

type MembershipBlockProps = {
    title: string
    plans: {
        name: string
        price: string
        period?: string
        features: { text: string; id?: string }[]
        buttonText: string
        isPro?: boolean
        id?: string
    }[]
}

export const MembershipBlock: React.FC<MembershipBlockProps> = (props) => {
    const { title, plans } = props

    const mappedPlans = plans?.map((plan) => ({
        title: plan.name,
        price: plan.price,
        period: plan.period,
        features: plan.features?.map((f) => f.text) || [],
        buttonText: plan.buttonText,
        variant: (plan.isPro ? 'pro' : 'default') as 'pro' | 'default',
    }))

    return (
        <Membership title={title} plans={mappedPlans} />
    )
}
