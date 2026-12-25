import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 text-center text-base leading-tight font-semibold transition-colors border-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 max-w-full [&_svg]:shrink-0 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: 'border-foreground bg-foreground text-white hover:bg-[#4a240d] hover:border-[#4a240d]',
        destructive: 'border-destructive bg-destructive text-white hover:bg-destructive/90',
        outline: 'border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-white',
        secondary: 'border-secondary bg-secondary text-secondary-foreground hover:border-foreground',
        ghost: 'border-transparent hover:bg-accent hover:text-accent-foreground',
        link: 'border-transparent text-primary underline underline-offset-4 hover:decoration-[3px]',
      },
      size: {
        default: 'min-h-12 px-5 py-2.5',
        sm: 'min-h-11 px-4 py-2',
        lg: 'min-h-13 px-6 py-3',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
