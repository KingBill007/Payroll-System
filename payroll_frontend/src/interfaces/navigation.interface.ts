import type { ReactNode } from 'react'

export interface PageMeta {
  title: string
  description: string
}

export interface NavigationItem extends PageMeta {
  path: string
  icon: ReactNode
}
