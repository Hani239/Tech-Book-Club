import { cn } from "@/utilities/cn"
import * as React from "react"

const Avatar = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        data-slot="avatar"
        className={cn(
            "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
            className
        )}
        {...props}
    />
))
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef<
    HTMLImageElement,
    Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src?: string | { src: string;[key: string]: any } }
>(({ className, src, alt, ...props }, ref) => {
    // Simple fallback logic: if src is missing or error, hide image (so fallback shows)
    // To properly implement fallback without radix, use state.
    const [hasError, setHasError] = React.useState(false);

    if (hasError || !src) {
        return null;
    }

    const imageSrc = typeof src === 'object' && 'src' in src ? src.src : src;

    return (
        <img
            ref={ref}
            src={imageSrc}
            alt={alt}
            onError={() => setHasError(true)}
            className={cn("aspect-square h-full w-full", className)}
            {...props}
        />
    )
})
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex h-full w-full items-center justify-center rounded-full bg-muted",
            className
        )}
        {...props}
    />
))
AvatarFallback.displayName = "AvatarFallback"

export { Avatar, AvatarFallback, AvatarImage }

