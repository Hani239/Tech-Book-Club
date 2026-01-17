import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'
import Image from 'next/image'

import profile1 from '@/images/AuthorImage1.svg'
import profile2 from '@/images/CustomerImage02.webp'
import profile3 from '@/images/CustomerImage03.webp'

import { cn } from '@/utilities/cn'

export const SmallCard = ({ className }: { className?: string }) => {
    return (
        <Card className="w-fit border-none shadow-none bg-transparent">
            <CardContent className="flex gap-3 p-0">
                <div className="flex -space-x-3">
                    <Image
                        src={profile1}
                        alt="User 1"
                        className="w-8 h-8 rounded-full border-2 border-background"
                        width={32}
                        height={32}
                    />
                    <Image
                        src={profile2}
                        alt="User 2"
                        className="w-8 h-8 rounded-full border-2 border-background"
                        width={32}
                        height={32}
                    />
                    <Image
                        src={profile3}
                        alt="User 3"
                        className="w-8 h-8 rounded-full border-2 border-background"
                        width={32}
                        height={32}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                    </div>
                    <p className={cn("text-xs font-mono font-medium text-[#062730]/80", className)}>200+ developers joined already</p>
                </div>
            </CardContent>
        </Card>
    )
}
