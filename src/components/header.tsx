import { Button } from './ui/button'
import CodeIcon from './ui/code-icon'
import { SECTIONS } from '@/lib/constants'

const Header = () => {
  function formatheaderCount(key: number) {
    return '0' + (key + 1)
  }

  return (
    <header className='py-4 border-b border-line'>
      <div className='wrap flex items-center justify-between'>
        <a href='#top' className='flex items-center gap-3'>
          <CodeIcon />
          <span className='font-mono text-label tracking-nav text-ink'>
            jackhotchkiss<span className='text-hot'>.dev</span>
          </span>
        </a>

        <div className='flex gap-8 items-center'>
          <ul className='flex list-none gap-8'>
            {SECTIONS.map((sectionName, key) => {
              return (
                <a key={key} href={`#${sectionName}`}>
                  <li className='space-x-2'>
                    <span className='text-hot text-label'>{formatheaderCount(key)}</span>
                    <span className='uppercase text-label'>{sectionName}</span>
                  </li>
                </a>
              )
            })}
          </ul>
          <a href='#contact'>
            <Button>Get In Touch</Button>
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
