import { NAME, ROLE, SHORT_PERSONAL_DESCRIPTION } from '@/lib/constants'
import LookingForWork from './available-for-work'
import { Button, ButtonLink } from './ui/button'
import { ArrowRight } from 'lucide-react'

const Hero = () => {
  return (
    <div className='flex items-center justify-between'>
      <div className='flex flex-col items-start gap-6'>
        <LookingForWork />

        <p className='font-mono text-copy text-muted'>&gt; hello world. my name is</p>

        <h1 className='font-display text-hero font-bold uppercase text-ink text-shadow-chroma animate-boot-glitch'>
          [{NAME}]
        </h1>

        <p className='flex items-center gap-2 font-mono text-intro text-neon'>
          <span className='inline-block overflow-hidden whitespace-nowrap animate-type'>{ROLE}</span>
          <span aria-hidden className='inline-block h-[1.1em] w-[0.55em] bg-neon animate-blink' />
        </p>

        <p className='text-intro text-body'>{SHORT_PERSONAL_DESCRIPTION}</p>

        <div className='inline-flex gap-4'>
          <ButtonLink href='#contact'>
            Get in touch <ArrowRight />
          </ButtonLink>
          <ButtonLink href='#experience' variant='secondary'>
            View Experience
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}

export default Hero
