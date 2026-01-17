
import { CheckRight } from '@/components/CheckRight'
import { ClubLeft } from '@/components/ClubLeft'
import { HeroLeft } from '@/components/HeroLeft'
import { Membership } from '@/components/Membership'
import { PathComp } from '@/components/PathComp'

type Props = {}

const test = (props: Props) => {
    return (
        <div className="container py-20 space-y-20">
            <HeroLeft />
            <CheckRight />
            <PathComp />
            <Membership />
            <ClubLeft />
        </div>
    )
}

export default test
