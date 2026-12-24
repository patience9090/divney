import { m, useIsPresent } from 'framer-motion'
// Keep an exiting disclosure out of the tab order while its visual transition finishes.
export function MotionPanel({as='div',children,...props}) {
 const present=useIsPresent()
 const Tag=as==='nav'?m.nav:m.div
 return <Tag {...props} inert={!present} aria-hidden={!present||undefined}>{children}</Tag>
}
