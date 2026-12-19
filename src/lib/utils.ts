import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge<'chamfer'>({
  extend: {
    theme: {
      text: ['hero', 'cta', 'display', 'feature', 'role', 'title', 'lead', 'intro', 'copy', 'label', 'micro', 'nano'],
      tracking: ['hud', 'label', 'nav', 'mono'],
    },
    classGroups: {
      chamfer: [{ chamfer: ['xs', 'sm', 'md', 'card', 'frame', 'lg', 'xl', '2xl', (v: string) => /^\[.+\]$/.test(v)] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
