import { LOOKING_FOR_WORK } from '@/lib/constants'
import { cn } from '@/lib/utils'

const LookingForWork = () => {
  const containerStyles = LOOKING_FOR_WORK ? 'text-neon border-neon bg-neon/10' : 'text-muted border-edge bg-raised'
  const signalStyles = LOOKING_FOR_WORK ? 'border-neon' : 'border-edge'
  const dotStyles = LOOKING_FOR_WORK ? 'bg-neon' : 'bg-dim'

  return (
    <div
      className={cn(
        containerStyles,
        'text-label tracking-label uppercase border py-2 px-3 inline-flex items-center justify-center gap-2',
      )}
    >
      <span className='relative flex size-2'>
        {LOOKING_FOR_WORK && (
          <span className={cn(signalStyles, 'absolute inset-0 rounded-full border animate-signal')} />
        )}
        <span className={cn(dotStyles, 'relative size-2 rounded-full')} />
      </span>
      {LOOKING_FOR_WORK ? 'Looking For Work' : 'Not Looking For Work'}
    </div>
  )
}

export default LookingForWork
