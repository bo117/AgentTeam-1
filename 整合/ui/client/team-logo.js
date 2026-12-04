import { createElement as h } from 'react'
import teamLogoUrl from './assets/team-logo.png'

export function TeamLogo({ size = 28, className }) {
  return h('img', {
    src: teamLogoUrl,
    alt: 'AgentTeam 标志',
    width: size,
    height: size,
    className,
    draggable: false,
    style: { display: 'inline-block', flexShrink: 0, objectFit: 'contain', background: '#fff', borderRadius: 4, verticalAlign: 'middle' },
  })
}
