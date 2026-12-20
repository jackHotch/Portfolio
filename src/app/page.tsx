import { Button } from '@/components/ui/button'
import Header from '@/components/header'

export default function Home() {
  return (
    <div>
      <Header />
      <section className='relative isolate overflow-hidden border-b border-line'>
        {/* the floor */}
        <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 overflow-hidden'>
          <div className='grid-floor animate-grid absolute -inset-x-1/2 bottom-0 h-[200%]' />
        </div>

        {/* hero content */}

        <div className='wrap pt-32 pb-72'>
          ...name, tagline, buttons, photo card...
          <Button>Primary</Button>
          <Button variant='secondary'>Secondary</Button>
        </div>
      </section>
      <div aria-hidden className='scanlines pointer-events-none fixed inset-0 z-50' />
    </div>
  )
}
